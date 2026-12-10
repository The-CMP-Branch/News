# Post comments (Firebase)

Comments use the Firebase **Spark (free)** plan: no Cloud Functions, no phone auth, no realtime listeners. Two switches control them. `_config.yml` `comments_enabled` includes the UI in the static build. Firestore `siteConfig/comments.enabled` is the runtime kill switch.

## Architecture

1. Readers sign in with **email/password** or **Google** (Firebase Auth).
2. They submit a comment as `status: pending` in Firestore, in the same write batch as a per-uid quota document.
3. Grokbot lists pending comments via `tools/moderate-comments/moderate.js list`, judges them with its own model access, then applies verdicts with `moderate.js apply`.
4. The post page loads one page of public comments with one-shot `getDocs` (no `onSnapshot`, no polling). The oldest 20 come first. **Load more comments** fetches the next newer page. Public rows are approved comments, plus removed comments whose text has already been deleted.

## Feature flags

| Switch | Where | Effect |
|--------|--------|--------|
| Build-time | `_config.yml` → `comments_enabled` | `true` includes the comment UI and Firebase SDK. `false` omits them |
| Instant kill | Firestore `siteConfig/comments` → `{ enabled: false }` | Security rules reject every create; client hides the section after one `getDoc` |

Turn the kill switch off in the Firebase console (or Admin SDK) without a git deploy. Enforce App Check on Firestore before setting `enabled` to `true` in production.

## Console setup (Spark)

1. Create a Firebase project; stay on the **Spark** plan. Set `.firebaserc` `projects.default` to that project id.
2. Enable **Authentication** → Email/Password and Google.
3. Authorized domains: `the-cmp-branch.github.io`, `localhost`.
4. Create a **Firestore** database.
5. Deploy rules and indexes from this repo with the guarded script (never `firebase use` or a bare `firebase deploy`). Log in once, then always pass `--project` explicitly:
   ```bash
   npm install
   firebase login
   tools/deploy-firestore.sh --project the-cmp-branch
   ```
   Or deploy only rules / only indexes:
   `tools/deploy-firestore.sh --project the-cmp-branch --only rules`,
   `tools/deploy-firestore.sh --project the-cmp-branch --only indexes`.
   `npm run deploy:firestore` runs the same script.
6. Create document `siteConfig/comments` with `{ "enabled": false }`.
7. Set up **App Check** (see below). Enforce on Firestore **before** turning comments fully on in production.
8. Create a service account for the news bot only. Store the JSON **outside** this repository. Point `GOOGLE_APPLICATION_CREDENTIALS` at it when running moderation.
9. **Authentication** → **Settings** → **Password policy**: require at least 8 characters with upper and lower case, a number, and a special character, and enforce it.
10. **Authentication** → **Settings** → **User actions**: turn on **Email enumeration protection**.
11. Do **not** enable Cloud Functions or phone auth.

## App Check (reCAPTCHA Enterprise / Google Cloud Fraud Defense)

Classic reCAPTCHA is deprecated. The site uses Firebase’s **reCAPTCHA Enterprise** provider (`ReCaptchaEnterpriseProvider` in `assets/js/comments.js`). In Google Cloud this product appears as **Fraud Defense**.

### 1. Create a score-based Enterprise key

1. Open [Google Cloud Console](https://console.cloud.google.com/) → project **the-cmp-branch** (same GCP project as Firebase).
2. Go to **Security** → **Fraud Defense** (or search “reCAPTCHA Enterprise”).
3. Enable the **reCAPTCHA Enterprise API** if prompted.
4. **Create key**:
   - Platform: **Website**
   - Domains: add **`the-cmp-branch.github.io` only** for the production key  
     Do **not** put `localhost` on a key you will use in production (Google’s guidance — use App Check debug tokens locally instead).
   - Leave **Use checkbox challenge** **unchecked** (score-based / invisible).
5. Copy the **site key**.

### 2. Register it in Firebase App Check

1. [Firebase Console](https://console.firebase.google.com/) → **the-cmp-branch** → **Build** → **App Check** (or **Security** → **App Check**).
2. Select the **web** app that matches `firebase.appId` in `_config.yml`.
3. Register / edit provider → choose **reCAPTCHA Enterprise** (not Classic / v3).
4. Paste the Fraud Defense site key → Save.
5. Put the same site key in `_config.yml` as `firebase.appCheckSiteKey`.
6. Restart `jekyll serve` (or redeploy) so the page picks up the new key.

### 3. Confirm locally (Monitor, not Enforce yet)

1. App Check → **APIs**: leave **Cloud Firestore** on **Monitor**.
2. Serve locally and open a **post** page (comments only load on posts):  
   `http://127.0.0.1:4000/News/…` (must be `localhost` or `127.0.0.1`, not a LAN IP).
3. DevTools → **Console** (clear filters; show Info). You should see:
   - `[comments] App Check debug mode on…`
   - then Firebase: `App Check debug token: "<uuid>"…`
4. App Check → your web app → ⋮ → **Manage debug tokens** → add that UUID.
5. Reload, sign in, try comments. Metrics should show verified requests.

**If no UUID appears**, generate one in the console instead:

1. App Check → web app → ⋮ → **Manage debug tokens** → **Add debug token** → **Generate**.
2. Copy the UUID (keep it private; do not commit it).
3. Temporarily change the localhost block in `_includes/comments.html` from `true` to that quoted UUID string, restart `jekyll serve`, reload. Revert to `true` before committing.

### 4. Enforce on Firestore

1. App Check → **APIs** → **Cloud Firestore** → **Enforce**.
2. Enforcing Auth is optional (rules already require sign-in for writes).
3. After metrics look healthy, set `siteConfig/comments.enabled` to `true` in production.

### 5. Production check

After GitHub Pages deploy, open a live post and confirm App Check metrics show successes (no debug token in production).

**Quota note:** reCAPTCHA Enterprise assessments have a free monthly allowance on GCP; at this site’s traffic that is normally enough. Keep App Check token TTL at the default (~1 hour) so you are not re-attesting on every click.

## Site config

In `_config.yml`:

```yaml
comments_enabled: false
firebase:
  apiKey: "..."
  authDomain: "....firebaseapp.com"
  projectId: "..."
  appId: "..."
  appCheckSiteKey: "..."   # reCAPTCHA Enterprise site key from Fraud Defense
```

Those web values are public by design. Never commit the service-account private key.

## Safeguards

- **Verified email** required to create comments.
- **Account age** ≥ 10 minutes (`users/{uid}.createdAt`).
- **Per-uid quotas** (security rules): 5 comments / hour, 20 / day. Enforced via a batched quota doc + `getAfter`. The quota doc must take a new comment id in that same write, so an id cannot be reused. Clients cannot delete the quota doc. Not IP-based.
- **Display name** lives on `users/{uid}.displayName` (1–40 characters). Names are NFKC-normalized and limited to ASCII letters/digits plus spaces and `. _ -`, so Unicode lookalikes cannot impersonate staff. Readers choose the name themselves. It is never taken from the email address or the Google profile. Reserved names are checked with spaces and `. _ -` stripped: anything containing `admin`, `moderator` or `cmpbranch`, and `mod`, `editor`, `cmp` or `staff` on their own (optionally with `the` before or digits after), are rejected. The same check is in `firestore.rules` and `assets/js/comments.js`. A comment’s `authorName` must match the profile name. Existing comments keep the name they were posted with.
- **Pending-only creates**; clients cannot set `approved` or edit comment text.
- **Private** `commentModeration/{id}` (reason text) — no client read/write.
- **App Check** (reCAPTCHA Enterprise / Fraud Defense) before going live.
- **Grok daily cap** (default 100) in `moderationMeta/grokCalls-YYYY-MM-DD`, incremented inside a transaction per applied verdict.
- Comment bodies may use limited Markdown (emphasis, lists, links, code). The client uses vendored `marked` + `DOMPurify` under `assets/js/vendor/` (not a live CDN) and sanitizes before `innerHTML`. Moderation still sees the raw string.
- Auth error messages do not reveal whether an email is already registered. New passwords must be at least 8 characters with upper and lower case, a number, and a special character The client checks this. Turn on the matching Firebase password policy and email enumeration protection in the console (see Console setup) so the API enforces them too.
- The public thread is paged (20 comments, oldest first, then newer pages). Admins page every status the same way. A signed-in reader also sees up to 100 of their own comments on that post, including ones that are not public yet. Their comments that fall inside the loaded page stay in order. Newer ones of theirs are listed after **Load more comments**, so they are not shown as the next comments while older public ones are still unloaded.
- Users can delete their Auth account from the account panel (type `delete` to confirm). The profile doc is removed, unless the account is banned. The quota doc is kept so the rate limit cannot be reset.
- Authors soft-remove their own **approved** comments (`status: removed`, `body: ""`) so readers see “This comment has been removed”. Authors hard-delete their own pending, held or rejected comments, so text that was never public leaves no placeholder. **Admins** can remove, approve or reject any comment; approving requires a non-empty body. Admins can also hard-delete. Clients cannot set the admin flag.
- **Banned** accounts (`users/{uid}.banned = true`, set in the console) cannot create comments or update quotas. They can still sign in, delete their own comments, and delete their account. They cannot delete their profile doc, so deleting and recreating it does not lift the ban.

## Admin accounts

Admins are assigned only in the Firebase console (or Admin SDK), never from the website:

1. **Authentication** → find the user → copy their **User UID**.
2. **Firestore** → `users/{uid}`:
   - If the doc does not exist yet, create it with `createdAt` (timestamp) after they have signed in once on the site.
   - Add a boolean field `admin` = `true`.
3. Redeploy rules if you have not already: `tools/deploy-firestore.sh --project the-cmp-branch --only rules` (and indexes: `tools/deploy-firestore.sh --project the-cmp-branch --only indexes`).
4. Sign in as that user on a post page. You should see **Approve** / **Reject** / **Remove** on every comment, including held, pending, approved, and rejected. **Remove** deletes the comment text. Deploy the composite indexes (`tools/deploy-firestore.sh --project the-cmp-branch --only indexes`) or the paged queries will fail.

To revoke admin, set `admin` to `false` or delete the field.

### Ban a user

1. **Authentication** → copy the user’s **UID**.
2. **Firestore** → `users/{uid}` → add boolean `banned` = `true` (or set an existing field).
3. They can no longer post. Clear `banned` or set it to `false` to reinstate.

### Check App Check enforcement

1. Open [Firebase Console](https://console.firebase.google.com/) → project **the-cmp-branch**.
2. **Build** → **App Check** (or **Security** → **App Check**).
3. Open the **APIs** tab.
4. Find **Cloud Firestore**.
5. Status should be **Enforced** (not only Monitor / Unenforced).
6. If it still says Monitor, open it and choose **Enforce**, then confirm.

Also confirm the web app is registered with **reCAPTCHA Enterprise** and that production traffic shows verified requests in App Check metrics.

## Moderation

See [tools/moderate-comments/README.md](../tools/moderate-comments/README.md).

Grokbot flow (no `XAI_API_KEY` — the bot moderates with its own access):

```bash
export GOOGLE_APPLICATION_CREDENTIALS=/secure/path/sa.json
npm run moderate:list > pending.json
# Grokbot produces verdicts.json from pending.json + rules
npm run moderate:apply < verdicts.json
```

Held or mis-classified comments can also be fixed in the site UI by an admin (Approve / Reject / Remove).

## Rules tests

```bash
npm install
npm run test:rules
```

Requires Java (Firestore emulator) and network once to download emulator binaries.
