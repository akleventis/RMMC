# RMMC — Rancho Maria Men's Club Website

## Overview
Member-facing website for the Rancho Maria Men's Club (RMMC), a men's golf club in Santa Maria, CA. Displays board announcements, tournament schedule, and season standings. Includes a password-protected admin panel for board members to manage content.

**Deployed:** Netlify — `https://ranchomaria.netlify.app/`

## Stack
- **React 19** + **Vite 8** — frontend framework and build tool
- **Tailwind CSS v4** — styling via `@tailwindcss/vite` plugin; no `tailwind.config.js` — design tokens live in `src/index.css` inside the `@theme` block
- **React Router v7** — client-side routing
- **Firebase** (project `super-tooper`, Spark plan) — Firestore + email/password auth

## Environment Variables
Required in `.env` (not committed):
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```
Firebase is initialized once in `src/lib/firebase.js`, which also exports the helpers every page uses: `col`, `ref`, `listOrdered`, `getSetting`, `swapOrder`, `attempt` (resolves to the error or null).

## Firestore Schema
The Firebase project is shared with other apps, so all data sits under `sites/rmmc/`. Doc ids are auto-ids (migrated docs keep their Supabase uuid).

| Collection | Fields | Notes |
|---|---|---|
| `announcements` | `body`, `display_order` | Plain text; double newlines render as paragraph breaks |
| `schedule` | `event_date`, `event_name`, `display_order`, `completed`, `year` | `event_date` free-form (e.g. "Jan 10"); `completed` renders dimmed + strikethrough; `year` (number) picks the tab |
| `links` | `label`, `url`, `display_order` | Standings page buttons (usually Google Sheets) |
| `settings/{key}` | `value` | Key: `announcements_title`; written with `setDoc` (upsert) |
| `admins/{uid}` | `email` | Write allowlist; unreadable from the client |

`firestore.rules`: public read, writes only for uids in `admins`. Firebase allows self-signup with the web key, so never loosen rules to `request.auth != null`.

## Auth
Firebase email/password auth. No sign-up flow in the app: admins are added in the Firebase console (Auth user + `admins/{uid}` doc, see README). `AdminGuard` (`src/components/AdminGuard.jsx`) wraps all `/admin/*` routes, subscribes to `onAuthStateChanged`, and redirects signed-out visitors to `/admin/login`.

## Public Routes

| Route | Component | Data |
|---|---|---|
| `/` | `Home` | `settings[announcements_title]`, `announcements` |
| `/schedule` | `Schedule` | `schedule`; heading fixed to "Tournament Schedule", year tabs (current + next, `src/lib/years.js`; defaults to next year from Dec 13) |
| `/standings` | `Standings` | `links` |

All public routes render inside `PublicLayout` in `App.jsx`, which wraps children with `<SiteNav />`.

## Admin Routes

All under `/admin/*`, protected by `AdminGuard`. The admin panel uses its own `AdminLayout` — a glass pill nav (dark active pill) separate from the public `SiteNav`.

| Route | Component | What it does |
|---|---|---|
| `/admin/login` | `Login` | Email/password sign-in |
| `/admin/announcements` | `AdminAnnouncements` | CRUD announcements; page title edit (auto-saves, 800 ms debounce) |
| `/admin/schedule` | `AdminSchedule` | Year tabs (current + next year); add/edit/delete rows; inline auto-save (800 ms debounce per field); reorder; mark completed |
| `/admin/standings` | `AdminStandings` | Add/edit/delete standings links; explicit Save button per link |

### Shared Admin Patterns
- **Reorder:** ▲/▼ buttons swap `display_order` between adjacent rows in one batched write (`swapOrder`).
- **Flash messages:** `StatusMsg` component shows success/error for 5 s, managed by a `useRef`-based debounce timer.
- **Refresh trigger:** A `tick` state integer increments to re-run the `useEffect` data fetch — no mutation-based optimistic updates.

## Project Structure
```
src/
  lib/
    firebase.js              # Firebase app, auth, Firestore helpers
  assets/
    rm_logo.png              # Club logo (used in SiteNav)
  components/
    SiteNav.jsx              # Public responsive nav (hamburger on mobile)
    AdminGuard.jsx           # Auth-gated wrapper
    AnnouncementCard.jsx     # Single announcement (paragraph-aware renderer)
    ScheduleTable.jsx        # Schedule — table on desktop, cards on mobile
    StatusMsg.jsx            # Admin flash message (success / error)
    YearTabs.jsx             # Segmented year control (Schedule + AdminSchedule)
    PageHeader.jsx           # Large page title for public pages
  pages/
    Home.jsx                 # Announcements page
    Schedule.jsx             # Schedule page
    Standings.jsx            # Standings links page
    admin/
      Login.jsx
      AdminLayout.jsx        # Admin shell (dark nav + <Outlet />)
      AdminAnnouncements.jsx
      AdminSchedule.jsx
      AdminStandings.jsx
  App.jsx                    # Route tree + PublicLayout
  index.css                  # Tailwind @import + @theme tokens + base styles
  main.jsx                   # React root
firestore.rules              # Firestore security rules (deploy: npx firebase-tools deploy --only firestore:rules)
```

## Design Tokens
Defined in `src/index.css` `@theme` and used as Tailwind utility classes throughout:

| Token | Value | Usage |
|---|---|---|
| `green` | `#1a5c38` | Primary brand — active nav pill, dates, buttons |
| `green-light` | `#2d7a50` | Button/link hover state |
| `gold` | `#c9a84c` | Accent — focus rings, background tint |
| `ink` | `#1d1d1f` | Body text and headings |
| `card` | `#ffffff` | Card/surface background |
| `muted` | `#6b7280` | Secondary/helper text |
| `danger` | `#c0392b` | Delete buttons |
| `danger-dark` | `#a93226` | Delete button hover |

Style is Apple "liquid glass", kept simple for older members: system font (SF on Apple), 17px base text, big tap targets, high-contrast ink text.
- `glass` (custom `@utility` in `index.css`): frosted white surface for nav, cards and lists; falls back to solid white under `prefers-reduced-transparency`
- Page background is a fixed soft green/gold gradient on `body` (glass needs something to blur)
- Lists (schedule, resources) are one grouped glass card with hairline dividers, not separate cards
- Every public page title goes through `PageHeader`

## Deployment
- **Platform:** Netlify
- **Build:** `npm run build` → publishes `dist/`
- `netlify.toml` has a catch-all SPA redirect (`/* → /index.html`, status 200)
- Env vars must be set in Netlify dashboard: **Site settings → Environment variables**

## Tickets

Linear project **rmmc** (team Toop, issue IDs `ENG-N`): https://linear.app/tooper/project/rmmc-97877a7662a0
File, update and close this repo's tickets there.
