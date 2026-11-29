#!/usr/bin/env node
/**
 * Moderate pending Firestore comments with Grok.
 *
 * Env:
 *   GOOGLE_APPLICATION_CREDENTIALS  — path to Firebase service-account JSON
 *   XAI_API_KEY                     — xAI API key
 *   XAI_MODEL                       — optional, default grok-4-1-fast-non-reasoning
 *   COMMENTS_BATCH_SIZE             — optional, default 20
 *   GROK_DAILY_CAP                  — optional, default 100
 *   POSTS_DIR                       — optional, default ../../_posts from this file
 *
 * Exit codes: 0 success, 1 fatal config/API setup error.
 * Individual comment failures leave status=pending and do not fail the run.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const admin = require("firebase-admin");

const BATCH_SIZE = Number(process.env.COMMENTS_BATCH_SIZE || 20);
const DAILY_CAP = Number(process.env.GROK_DAILY_CAP || 100);
const MODEL = process.env.XAI_MODEL || "grok-4-1-fast-non-reasoning";
const XAI_URL = "https://api.x.ai/v1/chat/completions";
const POSTS_DIR = process.env.POSTS_DIR
  || path.resolve(__dirname, "../../_posts");

const VALID = new Set(["approved", "rejected", "held"]);

async function main() {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    console.error("Missing XAI_API_KEY");
    process.exit(1);
  }
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    console.error("Missing GOOGLE_APPLICATION_CREDENTIALS");
    process.exit(1);
  }

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
  }
  const db = admin.firestore();

  const dayKey = utcDayKey(new Date());
  const metaRef = db.collection("moderationMeta").doc(`grokCalls-${dayKey}`);
  const metaSnap = await metaRef.get();
  let callsToday = metaSnap.exists ? Number(metaSnap.data().count || 0) : 0;
  if (callsToday >= DAILY_CAP) {
    console.log(`Daily Grok cap reached (${callsToday}/${DAILY_CAP}). Skipping.`);
    return;
  }

  const pendingSnap = await db
    .collection("comments")
    .where("status", "==", "pending")
    .orderBy("createdAt", "asc")
    .limit(BATCH_SIZE)
    .get();

  if (pendingSnap.empty) {
    console.log("No pending comments.");
    return;
  }

  console.log(`Processing ${pendingSnap.size} pending comment(s); Grok budget ${callsToday}/${DAILY_CAP}`);

  for (const docSnap of pendingSnap.docs) {
    if (callsToday >= DAILY_CAP) {
      console.log("Daily Grok cap hit mid-run. Stopping.");
      break;
    }

    const comment = docSnap.data();
    const commentId = docSnap.id;
    const postText = loadPostForSlug(comment.postSlug);

    let verdict;
    try {
      verdict = await askGrok(apiKey, {
        postSlug: comment.postSlug,
        postText,
        authorName: comment.authorName || "",
        body: comment.body || "",
      });
      callsToday += 1;
      await metaRef.set(
        { count: callsToday, day: dayKey, updatedAt: admin.firestore.FieldValue.serverTimestamp() },
        { merge: true }
      );
    } catch (err) {
      console.error(`Grok error for ${commentId}:`, err.message || err);
      continue; // leave pending
    }

    if (!VALID.has(verdict.status)) {
      console.error(`Invalid verdict for ${commentId}:`, verdict);
      continue; // leave pending
    }

    const batch = db.batch();
    batch.update(docSnap.ref, { status: verdict.status });
    batch.set(db.collection("commentModeration").doc(commentId), {
      model: MODEL,
      reason: String(verdict.reason || "").slice(0, 500),
      at: admin.firestore.FieldValue.serverTimestamp(),
      status: verdict.status,
    });
    await batch.commit();
    console.log(`${commentId} -> ${verdict.status}`);
  }
}

function utcDayKey(d) {
  return d.toISOString().slice(0, 10);
}

function loadPostForSlug(postSlug) {
  if (!postSlug) return "";
  // permalink: /News/YYYY/MM/DD/title/ or /YYYY/MM/DD/title/
  const parts = String(postSlug).split("/").filter(Boolean);
  // Find YYYY MM DD title — tolerate optional baseurl segment
  let i = 0;
  if (parts[0] && !/^\d{4}$/.test(parts[0])) i = 1;
  const year = parts[i];
  const month = parts[i + 1];
  const day = parts[i + 2];
  const title = parts[i + 3];
  if (!year || !month || !day || !title) return "";

  const prefix = `${year}-${month}-${day}-`;
  if (!fs.existsSync(POSTS_DIR)) return "";
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.startsWith(prefix) && f.endsWith(".md"));
  // Prefer exact slug match: YYYY-MM-DD-title.md
  const exact = `${prefix}${title}.md`;
  const file = files.includes(exact) ? exact : files[0];
  if (!file) return "";
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  // Strip front matter
  return raw.replace(/^---[\s\S]*?---\s*/, "").slice(0, 6000);
}

async function askGrok(apiKey, { postSlug, postText, authorName, body }) {
  const system = [
    "You moderate comments on a RISC OS community news site (The CMP Branch).",
    "Reply with ONLY a JSON object: {\"status\":\"approved\"|\"rejected\"|\"held\",\"reason\":\"short\"}.",
    "approved: civil, on-topic, not spam, not abusive, not doxxing, not clearly false claims presented as fact about living people.",
    "rejected: spam, abuse, hate, off-topic noise, advertising, or attempts to inject HTML/scripts.",
    "held: unsure — borderline tone, possible misinformation, or anything that needs a human.",
    "When unsure, choose held. Never invent status values.",
  ].join(" ");

  const user = [
    `Post slug: ${postSlug}`,
    `Post excerpt:\n${postText || "(unavailable)"}`,
    `Comment author: ${authorName}`,
    `Comment body:\n${body}`,
  ].join("\n\n");

  const res = await fetch(XAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`xAI HTTP ${res.status}: ${text.slice(0, 300)}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content || "";
  return parseVerdict(content);
}

function parseVerdict(content) {
  const trimmed = String(content).trim();
  // Allow fenced JSON
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const jsonText = fenced ? fenced[1].trim() : trimmed;
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    // Try to extract first {...}
    const m = jsonText.match(/\{[\s\S]*\}/);
    if (!m) return { status: "invalid", reason: "unparseable" };
    try {
      parsed = JSON.parse(m[0]);
    } catch {
      return { status: "invalid", reason: "unparseable" };
    }
  }
  return {
    status: String(parsed.status || "").toLowerCase(),
    reason: String(parsed.reason || ""),
  };
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
