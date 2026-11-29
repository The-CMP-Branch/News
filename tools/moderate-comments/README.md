# Comment moderation (Grok)

Standalone script for the news bot. Uses the Firebase Admin SDK and the xAI API.
Never commit service-account keys or `XAI_API_KEY`.

## Setup

```bash
cd tools/moderate-comments
npm install
```

Environment:

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_APPLICATION_CREDENTIALS` | Yes | Absolute path to a Firebase service-account JSON file (outside the repo) |
| `XAI_API_KEY` | Yes | xAI API key |
| `XAI_MODEL` | No | Default `grok-4-1-fast-non-reasoning` |
| `COMMENTS_BATCH_SIZE` | No | Max pending comments per run (default 20) |
| `GROK_DAILY_CAP` | No | Max Grok calls per UTC day (default 100) |
| `POSTS_DIR` | No | Path to `_posts` (default `../../_posts`) |

## Run

From the repo root (after installing root or this package's deps):

```bash
export GOOGLE_APPLICATION_CREDENTIALS=/secure/path/service-account.json
export XAI_API_KEY=...
node tools/moderate-comments/moderate.js
```

Or: `npm run moderate` from the repo root (same env vars).

The news bot should shell out to this on its existing schedule. Each run:

1. Checks `moderationMeta/grokCalls-YYYY-MM-DD` against the daily cap
2. Loads up to 20 `pending` comments (one-shot query)
3. Asks Grok for `{ "status": "approved"|"rejected"|"held", "reason": "..." }`
4. Writes `status` on the comment and the reason only to `commentModeration/{id}`
5. Leaves the comment `pending` on API errors or invalid JSON

`held` comments need a human in the Firebase console: set `status` to `approved` or `rejected`.
