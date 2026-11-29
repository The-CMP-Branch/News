/**
 * Post comments via Firebase Auth + Firestore.
 * One-shot reads only (getDoc / getDocs). No onSnapshot. No polling.
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  EmailAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  updatePassword,
  deleteUser,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  orderBy,
  limit,
  setDoc,
  updateDoc,
  writeBatch,
  deleteDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app-check.js";
import { marked } from "https://cdn.jsdelivr.net/npm/marked@15.0.12/+esm";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify@3.2.6/+esm";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const HOUR_CAP = 5;
const DAY_CAP = 20;
const BODY_MAX = 2000;

const root = document.getElementById("comments");
if (!root) {
  // Comment block not on this page.
} else {
  boot(root).catch((err) => {
    console.error("Comments failed to start:", err);
    showStatus(root, "Comments could not be loaded.", "error");
  });
}

async function boot(rootEl) {
  const cfg = readConfig(rootEl);
  if (!cfg) {
    return;
  }

  const app = initializeApp({
    apiKey: cfg.apiKey,
    authDomain: cfg.authDomain,
    projectId: cfg.projectId,
    appId: cfg.appId,
  });

  if (cfg.appCheckSiteKey) {
    // Local serve (jekyll / localhost): emit a debug token so App Check works
    // before you enforce, and after you register the token in the console.
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      // Must be set before initializeAppCheck.
      // eslint-disable-next-line no-undef
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(cfg.appCheckSiteKey),
      isTokenAutoRefreshEnabled: true,
    });
  }

  const auth = getAuth(app);
  const db = getFirestore(app);
  const postSlug = cfg.postSlug;

  const listEl = document.getElementById("comments-list");
  const authWrap = document.getElementById("comments-auth");
  const signedOut = document.getElementById("comments-auth-signed-out");
  const signedIn = document.getElementById("comments-auth-signed-in");
  const userNameEl = document.getElementById("comments-user-name");
  const verifyHint = document.getElementById("comments-verify-hint");
  const compose = document.getElementById("comments-compose");
  const bodyInput = document.getElementById("comments-body");
  const charCount = document.getElementById("comments-char-count");

  // Kill switch — one getDoc. If off, hide UI and stop (no comment queries).
  const configSnap = await getDoc(doc(db, "siteConfig", "comments"));
  const enabled = configSnap.exists() && configSnap.data().enabled === true;
  if (!enabled) {
    rootEl.hidden = true;
    return;
  }

  authWrap.hidden = false;
  wireAuthUi(auth, db);
  wireCompose(auth, db, postSlug, listEl, bodyInput, charCount);

  // Public: approved + removed placeholders (one-shot).
  const publicComments = await loadPublicComments(db, postSlug);

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      signedOut.hidden = true;
      signedIn.hidden = false;
      userNameEl.textContent = displayNameFor(user);
      const verified = !!user.emailVerified;
      verifyHint.hidden = verified;
      compose.hidden = !verified;
      syncAccountPanel(user);
      await ensureUserDoc(db, user);
      const isAdminUser = await checkIsAdmin(db, user.uid);
      let comments;
      if (isAdminUser) {
        comments = await loadAllForAdmin(db, postSlug);
      } else {
        const own = await loadOwn(db, postSlug, user.uid);
        comments = mergeComments(publicComments, own);
      }
      renderList(listEl, comments, user.uid, db, isAdminUser);
    } else {
      signedOut.hidden = false;
      signedIn.hidden = true;
      compose.hidden = true;
      verifyHint.hidden = true;
      const accountPanel = document.getElementById("comments-account-panel");
      if (accountPanel) accountPanel.hidden = true;
      renderList(listEl, publicComments, null, db, false);
    }
  });
}

function readConfig(rootEl) {
  const apiKey = rootEl.dataset.firebaseApiKey || "";
  const authDomain = rootEl.dataset.firebaseAuthDomain || "";
  const projectId = rootEl.dataset.firebaseProjectId || "";
  const appId = rootEl.dataset.firebaseAppId || "";
  const postSlug = rootEl.dataset.postSlug || "";
  if (!apiKey || !authDomain || !projectId || !appId || !postSlug) {
    return null;
  }
  return {
    apiKey,
    authDomain,
    projectId,
    appId,
    postSlug,
    appCheckSiteKey: rootEl.dataset.firebaseAppCheckSiteKey || "",
  };
}

function hasPasswordProvider(user) {
  return !!user?.providerData?.some((p) => p.providerId === "password");
}

function syncAccountPanel(user) {
  const nameInput = document.getElementById("comments-account-display-name");
  const passwordForm = document.getElementById("comments-account-password-form");
  const googleHint = document.getElementById("comments-account-google-hint");
  const deletePasswordWrap = document.getElementById("comments-delete-password-wrap");
  const deleteInput = document.getElementById("comments-delete-confirm-input");
  const deletePassword = document.getElementById("comments-delete-password");
  if (nameInput) {
    nameInput.value = user.displayName || "";
  }
  const emailPassword = hasPasswordProvider(user);
  if (passwordForm) passwordForm.hidden = !emailPassword;
  if (googleHint) googleHint.hidden = emailPassword;
  if (deletePasswordWrap) deletePasswordWrap.hidden = !emailPassword;
  if (deleteInput) deleteInput.value = "";
  if (deletePassword) deletePassword.value = "";
}

function wireAuthUi(auth, db) {
  const googleBtn = document.getElementById("comments-google-btn");
  const emailToggle = document.getElementById("comments-email-toggle");
  const emailForm = document.getElementById("comments-email-form");
  const registerBtn = document.getElementById("comments-email-register");
  const forgotBtn = document.getElementById("comments-forgot-password");
  const signOutBtn = document.getElementById("comments-signout-btn");
  const resendBtn = document.getElementById("comments-resend-verify");
  const accountToggle = document.getElementById("comments-account-toggle");
  const accountPanel = document.getElementById("comments-account-panel");
  const nameForm = document.getElementById("comments-account-name-form");
  const passwordForm = document.getElementById("comments-account-password-form");
  const userNameEl = document.getElementById("comments-user-name");
  const deleteConfirmSubmit = document.getElementById("comments-delete-confirm-submit");
  const deleteConfirmInput = document.getElementById("comments-delete-confirm-input");
  const deletePasswordInput = document.getElementById("comments-delete-password");

  googleBtn?.addEventListener("click", async () => {
    try {
      clearStatus();
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  emailToggle?.addEventListener("click", () => {
    if (!emailForm) return;
    emailForm.hidden = !emailForm.hidden;
  });

  emailForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("comments-email").value.trim();
    const password = document.getElementById("comments-password").value;
    try {
      clearStatus();
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  registerBtn?.addEventListener("click", async () => {
    const email = document.getElementById("comments-email").value.trim();
    const password = document.getElementById("comments-password").value;
    const name = document.getElementById("comments-display-name").value.trim();
    try {
      clearStatus();
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await updateProfile(cred.user, { displayName: name });
      }
      await sendEmailVerification(cred.user);
      showStatus(
        document.getElementById("comments"),
        "Account created. Check your email to verify, then refresh this page.",
        "info"
      );
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  forgotBtn?.addEventListener("click", async () => {
    const email = document.getElementById("comments-email")?.value.trim();
    if (!email) {
      showStatus(
        document.getElementById("comments"),
        "Enter your email above, then click Forgot password.",
        "error"
      );
      return;
    }
    try {
      clearStatus();
      await sendPasswordResetEmail(auth, email);
      showStatus(
        document.getElementById("comments"),
        "Password reset email sent. Check your inbox.",
        "info"
      );
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  accountToggle?.addEventListener("click", () => {
    if (!accountPanel) return;
    accountPanel.hidden = !accountPanel.hidden;
    const user = auth.currentUser;
    if (user && !accountPanel.hidden) syncAccountPanel(user);
  });

  nameForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    const name = document.getElementById("comments-account-display-name").value.trim();
    if (name.length < 1 || name.length > 40) {
      showStatus(document.getElementById("comments"), "Display name must be 1–40 characters.", "error");
      return;
    }
    try {
      clearStatus();
      await updateProfile(user, { displayName: name });
      if (userNameEl) userNameEl.textContent = displayNameFor(user);
      showStatus(document.getElementById("comments"), "Display name updated.", "info");
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  passwordForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user || !user.email || !hasPasswordProvider(user)) return;
    const currentPassword = document.getElementById("comments-account-current-password").value;
    const newPassword = document.getElementById("comments-account-new-password").value;
    if (newPassword.length < 6) {
      showStatus(document.getElementById("comments"), "New password must be at least 6 characters.", "error");
      return;
    }
    try {
      clearStatus();
      const cred = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, cred);
      await updatePassword(user, newPassword);
      passwordForm.reset();
      showStatus(document.getElementById("comments"), "Password updated.", "info");
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });

  deleteConfirmSubmit?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;
    const typed = (deleteConfirmInput?.value || "").trim();
    if (typed !== "delete") {
      showStatus(
        document.getElementById("comments"),
        'Type “delete” exactly to confirm account deletion.',
        "error"
      );
      return;
    }

    if (deleteConfirmSubmit) deleteConfirmSubmit.disabled = true;
    try {
      clearStatus();
      if (hasPasswordProvider(user)) {
        const password = deletePasswordInput?.value || "";
        if (!password || !user.email) {
          showStatus(document.getElementById("comments"), "Enter your current password to delete this account.", "error");
          return;
        }
        const cred = EmailAuthProvider.credential(user.email, password);
        await reauthenticateWithCredential(user, cred);
      } else {
        await reauthenticateWithPopup(user, new GoogleAuthProvider());
      }

      const uid = user.uid;
      // Best-effort cleanup while still authenticated.
      try {
        await deleteDoc(doc(db, "users", uid));
      } catch (err) {
        console.warn("Could not delete user profile doc:", err);
      }
      try {
        await deleteDoc(doc(db, "commentQuotas", uid));
      } catch (err) {
        console.warn("Could not delete quota doc:", err);
      }

      await deleteUser(user);
      showStatus(document.getElementById("comments"), "Account deleted.", "info");
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    } finally {
      if (deleteConfirmSubmit) deleteConfirmSubmit.disabled = false;
    }
  });

  signOutBtn?.addEventListener("click", async () => {
    await signOut(auth);
  });

  resendBtn?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await sendEmailVerification(user);
      showStatus(document.getElementById("comments"), "Verification email sent.", "info");
    } catch (err) {
      showStatus(document.getElementById("comments"), authErrorMessage(err), "error");
    }
  });
}

function wireCompose(auth, db, postSlug, listEl, bodyInput, charCount) {
  bodyInput?.addEventListener("input", () => {
    if (charCount) charCount.textContent = String(bodyInput.value.length);
  });

  document.querySelector(".comments-md-toolbar")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-md]");
    if (!btn || !bodyInput) return;
    e.preventDefault();
    applyMarkdownAction(bodyInput, btn.dataset.md);
    if (charCount) charCount.textContent = String(bodyInput.value.length);
    bodyInput.focus();
  });

  document.getElementById("comments-compose")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    if (!user.emailVerified) {
      showStatus(document.getElementById("comments"), "Verify your email before commenting.", "error");
      return;
    }

    const body = bodyInput.value.trim();
    if (body.length < 1 || body.length > BODY_MAX) {
      showStatus(document.getElementById("comments"), "Comment must be 1–2000 characters.", "error");
      return;
    }

    const submitBtn = document.getElementById("comments-submit");
    if (submitBtn) submitBtn.disabled = true;

    try {
      clearStatus();
      const commentRef = doc(collection(db, "comments"));
      const quotaRef = doc(db, "commentQuotas", user.uid);
      const quotaSnap = await getDoc(quotaRef);
      const now = Date.now();
      const nextQuota = nextQuotaFields(quotaSnap.exists() ? quotaSnap.data() : null, now, commentRef.id);

      const batch = writeBatch(db);
      batch.set(quotaRef, nextQuota, { merge: true });
      batch.set(commentRef, {
        postSlug,
        authorUid: user.uid,
        authorName: displayNameFor(user),
        body,
        createdAt: serverTimestamp(),
        status: "pending",
      });
      await batch.commit();

      bodyInput.value = "";
      if (charCount) charCount.textContent = "0";

      // Local-only append — no refetch, no listener.
      prependLocalComment(listEl, {
        id: commentRef.id,
        authorName: displayNameFor(user),
        body,
        createdAt: new Date(),
        status: "pending",
        authorUid: user.uid,
      }, user.uid, db);

      showStatus(
        document.getElementById("comments"),
        "Comment submitted and awaiting moderation.",
        "info"
      );
    } catch (err) {
      console.error(err);
      showStatus(document.getElementById("comments"), commentErrorMessage(err), "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function nextQuotaFields(existing, nowMs, commentId) {
  const hourStart = existing?.hourWindowStart?.toMillis?.()
    ?? (typeof existing?.hourWindowStart?.seconds === "number"
      ? existing.hourWindowStart.seconds * 1000
      : null);
  const dayStart = existing?.dayWindowStart?.toMillis?.()
    ?? (typeof existing?.dayWindowStart?.seconds === "number"
      ? existing.dayWindowStart.seconds * 1000
      : null);

  let hourCount = existing?.hourCount ?? 0;
  let dayCount = existing?.dayCount ?? 0;
  const resetHour = hourStart == null || nowMs - hourStart >= HOUR_MS;
  const resetDay = dayStart == null || nowMs - dayStart >= DAY_MS;

  if (resetHour) hourCount = 0;
  if (resetDay) dayCount = 0;

  if (hourCount >= HOUR_CAP) {
    throw Object.assign(new Error("Hourly comment limit reached. Try again later."), { code: "quota/hour" });
  }
  if (dayCount >= DAY_CAP) {
    throw Object.assign(new Error("Daily comment limit reached. Try again tomorrow."), { code: "quota/day" });
  }

  // Window starts use serverTimestamp on reset so rules can require == request.time.
  return {
    hourWindowStart: resetHour ? serverTimestamp() : existing.hourWindowStart,
    hourCount: hourCount + 1,
    dayWindowStart: resetDay ? serverTimestamp() : existing.dayWindowStart,
    dayCount: dayCount + 1,
    lastCommentId: commentId,
  };
}

async function ensureUserDoc(db, user) {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, { createdAt: serverTimestamp() });
  }
}

async function checkIsAdmin(db, uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() && snap.data().admin === true;
}

async function loadPublicComments(db, postSlug) {
  const q = query(
    collection(db, "comments"),
    where("postSlug", "==", postSlug),
    where("status", "in", ["approved", "removed"]),
    orderBy("createdAt", "asc"),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => normalizeComment(d.id, d.data()));
}

async function loadAllForAdmin(db, postSlug) {
  const q = query(
    collection(db, "comments"),
    where("postSlug", "==", postSlug),
    orderBy("createdAt", "asc"),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => normalizeComment(d.id, d.data()));
}

async function loadOwn(db, postSlug, uid) {
  const q = query(
    collection(db, "comments"),
    where("postSlug", "==", postSlug),
    where("authorUid", "==", uid),
    orderBy("createdAt", "asc"),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => normalizeComment(d.id, d.data()));
}

function normalizeComment(id, data) {
  const created = data.createdAt?.toDate?.() ?? null;
  return {
    id,
    authorUid: data.authorUid || "",
    authorName: data.authorName || "Anonymous",
    body: data.body || "",
    status: data.status || "pending",
    createdAt: created,
  };
}

function mergeComments(approved, own) {
  const byId = new Map();
  for (const c of approved) byId.set(c.id, c);
  for (const c of own) {
    if (!byId.has(c.id)) byId.set(c.id, c);
  }
  return Array.from(byId.values()).sort((a, b) => {
    const at = a.createdAt ? a.createdAt.getTime() : 0;
    const bt = b.createdAt ? b.createdAt.getTime() : 0;
    return at - bt;
  });
}

function renderList(listEl, comments, currentUid, db, isAdminUser = false) {
  listEl.replaceChildren();
  if (!comments.length) {
    const empty = document.createElement("p");
    empty.className = "comments-empty";
    empty.textContent = "No comments yet.";
    listEl.appendChild(empty);
    return;
  }
  for (const c of comments) {
    listEl.appendChild(commentElement(c, currentUid, db, isAdminUser));
  }
}

function prependLocalComment(listEl, comment, currentUid, db, isAdminUser = false) {
  const empty = listEl.querySelector(".comments-empty, .comments-loading");
  if (empty) empty.remove();
  listEl.appendChild(commentElement(comment, currentUid, db, isAdminUser));
}

function commentElement(c, currentUid, db, isAdminUser = false) {
  const article = document.createElement("article");
  article.className = "comment";
  article.dataset.commentId = c.id;
  article.dataset.status = c.status;
  if (currentUid) article.dataset.viewerUid = currentUid;

  if (c.status === "removed") {
    article.classList.add("comment-removed");
    const placeholder = document.createElement("p");
    placeholder.className = "comment-removed-placeholder";
    placeholder.textContent = "This comment has been removed";
    article.appendChild(placeholder);
    if (isAdminUser && db) {
      article.appendChild(adminActions(c, currentUid, db, isAdminUser));
    }
    return article;
  }

  const meta = document.createElement("div");
  meta.className = "comment-meta";

  const name = document.createElement("span");
  name.className = "comment-author";
  name.textContent = c.authorName;
  meta.appendChild(name);

  if (c.createdAt) {
    const time = document.createElement("time");
    time.className = "comment-time";
    time.dateTime = c.createdAt.toISOString();
    time.textContent = formatDate(c.createdAt);
    meta.appendChild(time);
  }

  const showModBadge = isAdminUser || c.authorUid === currentUid;
  if (c.status === "pending" && showModBadge) {
    const badge = document.createElement("span");
    badge.className = "comment-badge comment-badge-pending";
    badge.textContent = "Awaiting review";
    meta.appendChild(badge);
  } else if (c.status === "rejected" && showModBadge) {
    const badge = document.createElement("span");
    badge.className = "comment-badge comment-badge-rejected";
    badge.textContent = "Not published";
    meta.appendChild(badge);
  } else if (c.status === "held" && showModBadge) {
    const badge = document.createElement("span");
    badge.className = "comment-badge comment-badge-held";
    badge.textContent = "Under review";
    meta.appendChild(badge);
  }

  if (currentUid && c.authorUid === currentUid && db) {
    const del = document.createElement("button");
    del.type = "button";
    del.className = "comments-link-btn comment-delete";
    del.textContent = "Delete";
    del.addEventListener("click", async () => {
      if (!window.confirm("Delete this comment?")) return;
      try {
        await deleteDoc(doc(db, "comments", c.id));
        article.remove();
        const list = document.getElementById("comments-list");
        if (list && !list.querySelector(".comment")) {
          const empty = document.createElement("p");
          empty.className = "comments-empty";
          empty.textContent = "No comments yet.";
          list.appendChild(empty);
        }
      } catch (err) {
        showStatus(document.getElementById("comments"), err?.message || "Could not delete.", "error");
      }
    });
    meta.appendChild(del);
  }

  article.appendChild(meta);

  const body = document.createElement("div");
  body.className = "comment-body";
  body.innerHTML = renderCommentBody(c.body);
  article.appendChild(body);

  if (isAdminUser && db) {
    article.appendChild(adminActions(c, currentUid, db, isAdminUser));
  }

  return article;
}

function adminActions(c, currentUid, db, isAdminUser) {
  const actions = document.createElement("div");
  actions.className = "comment-admin-actions";

  const statuses = [
    { status: "approved", label: "Approve" },
    { status: "rejected", label: "Reject" },
    { status: "removed", label: "Remove" },
  ];

  for (const { status, label } of statuses) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-secondary comment-admin-btn";
    btn.textContent = label;
    btn.disabled = c.status === status;
    btn.addEventListener("click", async () => {
      if (status === "removed" && !window.confirm("Remove this comment? Readers will see a placeholder.")) {
        return;
      }
      const buttons = actions.querySelectorAll("button");
      buttons.forEach((b) => { b.disabled = true; });
      try {
        clearStatus();
        await updateDoc(doc(db, "comments", c.id), { status });
        const updated = { ...c, status };
        const article = actions.closest(".comment");
        const next = commentElement(updated, currentUid, db, isAdminUser);
        article.replaceWith(next);
        showStatus(document.getElementById("comments"), `Comment marked ${status}.`, "info");
      } catch (err) {
        showStatus(document.getElementById("comments"), err?.message || "Could not update comment.", "error");
        buttons.forEach((b, i) => {
          b.disabled = statuses[i].status === c.status;
        });
      }
    });
    actions.appendChild(btn);
  }

  return actions;
}

const commentMarked = (() => {
  const renderer = new marked.Renderer();
  // Strip disallowed constructs; keep readable fallbacks where useful.
  renderer.html = () => "";
  renderer.image = () => "";
  renderer.heading = () => "";
  renderer.table = () => "";
  renderer.hr = () => "";

  marked.setOptions({
    gfm: true,
    breaks: true,
    renderer,
  });

  // Force safe link attributes after sanitize.
  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName !== "A") return;
    const href = node.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) {
      node.removeAttribute("href");
    }
    node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener noreferrer");
  });

  return marked;
})();

/**
 * Insert or wrap Markdown around the current textarea selection.
 */
function applyMarkdownAction(textarea, action) {
  const start = textarea.selectionStart ?? 0;
  const end = textarea.selectionEnd ?? 0;
  const value = textarea.value;
  const selected = value.slice(start, end);
  let insert = "";
  let cursorStart = start;
  let cursorEnd = end;

  switch (action) {
    case "bold": {
      const inner = selected || "bold text";
      insert = `**${inner}**`;
      cursorStart = start + 2;
      cursorEnd = cursorStart + inner.length;
      break;
    }
    case "italic": {
      const inner = selected || "italic text";
      insert = `*${inner}*`;
      cursorStart = start + 1;
      cursorEnd = cursorStart + inner.length;
      break;
    }
    case "code": {
      const inner = selected || "code";
      insert = `\`${inner}\``;
      cursorStart = start + 1;
      cursorEnd = cursorStart + inner.length;
      break;
    }
    case "link": {
      const label = selected || "link text";
      insert = `[${label}](https://)`;
      cursorStart = start + label.length + 3;
      cursorEnd = cursorStart + 8; // select https://
      break;
    }
    case "ul": {
      const lines = (selected || "list item").split("\n");
      insert = lines.map((line) => `- ${line.replace(/^[-*]\s+/, "")}`).join("\n");
      if (start > 0 && value[start - 1] !== "\n") {
        insert = `\n${insert}`;
        cursorStart = start + 1 + 2;
      } else {
        cursorStart = start + 2;
      }
      cursorEnd = start + insert.length;
      break;
    }
    case "quote": {
      const lines = (selected || "quote").split("\n");
      insert = lines.map((line) => `> ${line.replace(/^>\s+/, "")}`).join("\n");
      if (start > 0 && value[start - 1] !== "\n") {
        insert = `\n${insert}`;
        cursorStart = start + 1 + 2;
      } else {
        cursorStart = start + 2;
      }
      cursorEnd = start + insert.length;
      break;
    }
    default:
      return;
  }

  const next = value.slice(0, start) + insert + value.slice(end);
  if (next.length > BODY_MAX) return;
  textarea.value = next;
  textarea.setSelectionRange(cursorStart, cursorEnd);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
}

/**
 * Limited Markdown → sanitized HTML. Safe for innerHTML.
 */
function renderCommentBody(text) {
  const raw = String(text || "");
  if (!raw.trim()) return "";
  const html = commentMarked.parse(raw, { async: false });
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "p", "br", "strong", "b", "em", "i",
      "ul", "ol", "li",
      "a", "code", "pre", "blockquote",
    ],
    ALLOWED_ATTR: ["href", "title", "rel", "target"],
    ALLOW_DATA_ATTR: false,
  });
}

function displayNameFor(user) {
  if (user.displayName && user.displayName.trim()) return user.displayName.trim();
  if (user.email) return user.email.split("@")[0];
  return "Reader";
}

function formatDate(d) {
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function showStatus(rootEl, message, kind) {
  const el = document.getElementById("comments-status");
  if (!el) return;
  el.hidden = false;
  el.className = `comments-status comments-status-${kind || "info"}`;
  el.textContent = message;
}

function clearStatus() {
  const el = document.getElementById("comments-status");
  if (!el) return;
  el.hidden = true;
  el.textContent = "";
}

function authErrorMessage(err) {
  const code = err?.code || "";
  if (code === "auth/popup-closed-by-user") return "Sign-in popup was closed.";
  if (code === "auth/email-already-in-use") return "That email already has an account. Sign in instead.";
  if (code === "auth/wrong-password" || code === "auth/invalid-credential") return "Incorrect email or password.";
  if (code === "auth/weak-password") return "Password must be at least 6 characters.";
  if (code === "auth/too-many-requests") return "Too many attempts. Try again later.";
  if (code === "auth/requires-recent-login") return "For security, confirm your password (or Google sign-in) and try again.";
  if (code === "auth/user-not-found") return "No account found for that email.";
  if (code === "auth/missing-email") return "Enter your email address first.";
  return err?.message || "Sign-in failed.";
}

function commentErrorMessage(err) {
  if (err?.code === "quota/hour" || err?.code === "quota/day") return err.message;
  const code = err?.code || "";
  if (code === "permission-denied") {
    return "Could not post. Check that your email is verified and your account is at least 10 minutes old, or that you have not hit the rate limit.";
  }
  return err?.message || "Could not post comment.";
}
