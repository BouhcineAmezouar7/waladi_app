# Wladi

Wladi is a frontend-only V1 demonstration for Moroccan private schools. It focuses on four connected needs: school transportation, homework, upcoming exams, and one school calendar.

## V1 scope

The active application supports five roles: `SCHOOL_ADMIN`, `PARENT`, `TEACHER`, `DRIVER`, and `ATTENDANT`. Global administration, student accounts, grades, attendance, billing, messaging, achievements, AI assistance, QR/NFC, and advanced reporting are outside V1.

Accounts are controlled by the school. An installation provisions its first administrator; the administrator creates school records and sends invitations; invited users activate their account and enter their assigned workspace. The current flow is simulated and creates no account, session, or authorization boundary.

See [MVP_SCOPE.md](./MVP_SCOPE.md) for workflows and integration boundaries.

## Technology

- Next.js 16.4 App Router and React 19
- strict TypeScript and Tailwind CSS v4
- next-intl with French-default, English, and Arabic routes
- React Hook Form, Zod, Framer Motion, and Lucide React
- Web App Manifest, conservative service worker, and IndexedDB transport-event queue foundation

## Architecture

Route files compose role-specific components. Fictional records remain in `src/data/`; reusable V1 domain types and pure rules are in `src/types/domain.ts` and `src/lib/mock/`. The PWA foundation is in `src/lib/pwa/`, while layout-level providers hold session-only demo state.

French is the proposed default locale. Until an approved French catalogue is supplied, `/fr` deliberately uses the complete English catalogue rather than rendering partial translation keys. Arabic keeps RTL layout and Arabic typography. School operations use `Africa/Casablanca`.

## Verification

```bash
npm ci
npm run verify
```

`verify` runs TypeScript, ESLint, translation-shape checks, and asset-reference checks. Browser testing and production builds are opt-in under [AGENTS.md](./AGENTS.md).

## Demonstration boundaries

- State synchronizes only inside one running frontend session and resets on reload.
- Transport positions, ETAs, notifications, authentication, and network calls are synthetic.
- Parent maps and location-derived alerts remain disabled unless privacy approval exists.
- The service worker caches only explicitly listed public brand assets, never private responses or credentials.
- IndexedDB queues minimal transport events with unique IDs; no backend synchronization exists yet.
- Frontend role checks are not authorization. A backend must enforce school, role, guardian, class, and trip access.

Before PWA release, manually test Android installation/update behavior, iPhone Add to Home Screen, offline/online indicators, queued-event recovery, notification-permission denial, active-trip update deferral, RTL layouts, and pending-event preservation across reloads.

Assets are documented in [ASSETS.md](./ASSETS.md).
