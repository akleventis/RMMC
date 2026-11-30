# RMMC — Rancho Maria Men's Club

Club website for Rancho Maria Men's Club. Public-facing pages for announcements, schedule, and standings links, plus a password-protected admin panel for managing content.

[![Netlify Status](https://api.netlify.com/api/v1/badges/979b24d4-b2f4-4ad0-9a93-f2e8c0a07801/deploy-status)](https://app.netlify.com/projects/ranchomaria/deploys)

## Setup

```bash
mise install                    # Node 24 (pinned in mise.toml)
mise run setup                  # secret-scanning hook + npm ci
op inject -i .env.tpl -o .env   # Firebase web config from 1Password
mise run dev
```

Secrets: 1Password, **Dev** vault, item **`rmmc`**. Variables are listed in `.env.example` and below.

## Stack

- **React 19** + **Vite** — SPA, builds to `dist/`
- **Tailwind CSS v4**
- **Firebase** (project `super-tooper`, Spark plan) — Firestore + email/password auth
- **Netlify** — hosting, auto-deploys on push to `main`

## Routes

| Route | Description |
|---|---|
| `/` | Announcements |
| `/schedule` | Tournament schedule |
| `/standings` | Google Sheets standings links |
| `/admin/login` | Admin login |
| `/admin/announcements` | Manage announcements |
| `/admin/schedule` | Manage schedule |
| `/admin/standings` | Manage standings links |

All unknown routes redirect to `/`.

## Database

Firestore. The Firebase project is shared, so everything lives under the `sites/rmmc` document. Doc IDs are auto-generated (migrated rows keep their Supabase uuid).

**`sites/rmmc/announcements`**: `body` (text, supports newlines), `display_order` (number)

**`sites/rmmc/schedule`**: `event_date` (free text, e.g. "Jan 10"), `event_name`, `display_order`, `completed` (bool, dimmed + strikethrough on public page)

**`sites/rmmc/links`** (standings page): `label`, `url` (Google Sheets URL), `display_order`

**`sites/rmmc/settings/{key}`**: `value`. Keys: `announcements_title`, `schedule_title`.

**`sites/rmmc/admins/{uid}`**: `email`. Allowlist of users who can write. Not readable or writable from the browser.

Access is set in `firestore.rules`: anyone reads, only allowlisted admins write. Deploy rules with `npx firebase-tools deploy --only firestore:rules` (replaces the project's rules, so keep other apps' rules in the same file if any appear).

## Auth

Firebase email/password auth. Login at `/admin/login` calls `signInWithEmailAndPassword`; Firebase persists the session in IndexedDB.

`AdminGuard` wraps all `/admin/*` routes and subscribes to `onAuthStateChanged`. Signed-out visitors redirect to `/admin/login`.

Adding an admin:
1. Firebase console → Authentication → Users → Add user. Copy the **User UID**.
2. Firestore → `sites/rmmc/admins` → Add document with that UID as the ID and field `email`.

Firebase lets anyone with the web API key sign up, so the `admins` allowlist is what blocks strangers. Turning off sign-up (Authentication → Settings → User actions → Enable create) is extra protection.

## Migrating from Supabase

One-time copy, kept until the Supabase project is deleted. Needs the Firebase service account key in 1Password (Dev → `rmmc firebase service account`) and admin users already created in Firebase Auth:

```bash
SUPABASE_URL=$(op read op://Dev/rmmc/VITE_SUPABASE_URL) \
SUPABASE_KEY=$(op read op://Dev/rmmc/VITE_SUPABASE_ANON_KEY) \
FIREBASE_SERVICE_ACCOUNT=$(op document get "rmmc firebase service account" --vault Dev) \
node scripts/migrate-from-supabase.mjs admin1@example.com admin2@example.com
```

Re-running overwrites the same docs, so it's safe to repeat.

## Environment variables

| variable | value |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase web app config `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

Set in `.env` locally (`op inject -i .env.tpl -o .env`) and in Netlify under Environment variables (Builds scope).
