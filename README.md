# Wladi

Wladi is a playful Moroccan EdTech experience that connects families, schools,
teachers, and school transportation teams. This repository contains the
frontend-only V1 demo: a multilingual landing page, role-based workspaces, mock
authentication flows, and an installable PWA foundation.

> **Demo status:** all people, schools, trips, messages, and academic records are
> fictional. The application does not create accounts, persist data, contact a
> backend, or provide a real authorization boundary.

## Product overview

The V1 product centers on four connected school-day needs:

- School transportation and trip updates
- Homework publishing and family visibility
- Upcoming exams
- A shared school calendar

The interface includes dedicated experiences for five roles:

| Role | Workspace | Main responsibilities represented in the demo |
| --- | --- | --- |
| School administrator | `/fr/school` | School records, invitations, academics, and transport operations |
| Parent | `/fr/parent` | Children, learning updates, calendar, and transport visibility |
| Teacher | `/fr/teacher` | Classes, students, homework, exams, and attendance views |
| Driver | `/fr/driver` | Route, stops, trip progress, and incidents |
| Bus attendant | `/fr/attendant` | Boarding, handover, passenger checks, and trip safety |

See [MVP_SCOPE.md](./MVP_SCOPE.md) for the detailed workflows, rules, and future
backend integration boundaries.

## Tech stack

- [Next.js](https://nextjs.org/) 16.4 with the App Router and React 19
- TypeScript in strict mode
- Tailwind CSS v4
- `next-intl` for locale-aware routing and messages
- Framer Motion for purposeful interface animation
- React Hook Form and Zod for form state and validation
- Lucide React for functional icons
- Web App Manifest, a conservative service worker, and an IndexedDB queue foundation

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm

### Installation

```bash
git clone <repository-url>
cd waladi_app
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Locale routing redirects to
the French-default experience at `/fr`. This frontend demo does not require
environment variables.

### Exploring the demo

The landing page provides access to the mock sign-in screens. You can also open
a workspace directly, for example:

```text
http://localhost:3000/fr/parent
http://localhost:3000/fr/teacher
http://localhost:3000/fr/school
http://localhost:3000/fr/driver
http://localhost:3000/fr/attendant
```

Mock login forms accept any valid email and a password of at least eight
characters. Including `invalid`, `verify`, `pending`, or `error` in the
identifier previews the corresponding authentication state. Successful sign-in
only navigates to a demo workspace; it does not create a session.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run lint` | Run ESLint |
| `npm run verify:static` | Check translation parity, asset references, and duplicate assets |
| `npm run verify` | Run the standard browser-free verification suite |
| `npm run build` | Create a production build |
| `npm run start` | Serve a previously created production build |

## Internationalization

Routes always include a locale prefix:

- `/fr` — default locale; currently uses the complete English catalogue until
  an approved French translation is available
- `/en` — English
- `/ar` — Arabic with right-to-left layout and Arabic typography

English and Arabic message shapes must remain identical. After changing
translations or public assets, run:

```bash
npm run verify:static
```

School operations use the `Africa/Casablanca` time zone.

## Project structure

```text
messages/                       Locale message catalogues
public/                         Brand, landing, dashboard, and PWA assets
scripts/verify-static.mjs       Translation and public-asset checks
src/app/[locale]/               Localized App Router pages
src/components/auth/            Mock authentication screens and forms
src/components/dashboard/       Role-specific dashboard experiences
src/components/landing/         Landing-page sections and artwork compositions
src/components/ui/              Genuinely shared UI primitives
src/data/                       Fictional static demo records
src/i18n/                       Locale routing and navigation helpers
src/lib/mock/                   Pure academic and transport demo rules
src/lib/pwa/                    Offline transport-event queue foundation
src/types/                      Shared domain and UI types
```

Route files stay focused on validation and composition. Role-specific state and
behavior live inside each dashboard area, while fictional records remain in
`src/data/`. Internal links use the locale-aware helpers from
`@/i18n/navigation`.

## Verification

Run the standard project checks before opening a pull request:

```bash
npm run verify
```

This runs TypeScript, ESLint, translation-shape validation, public asset
reference checks, and duplicate-asset detection. Visual changes should also be
reviewed manually at desktop and mobile sizes, including the Arabic RTL layout.

## Current boundaries

- Demo state is held in memory and resets when the page reloads.
- Changes do not synchronize across tabs, devices, or independent sessions.
- Authentication, notifications, transport positions, ETAs, and network calls
  are simulated.
- Frontend role checks are navigation behavior, not security. A backend must
  enforce school, role, guardian, class, and trip access.
- Parent location maps and location-derived alerts remain disabled pending
  privacy approval.
- The service worker caches only explicitly listed public brand assets; it does
  not cache private responses or credentials.
- IndexedDB can queue minimal transport events, but no backend synchronization,
  push delivery, background GPS, or conflict resolution exists yet.

Before a PWA release, manually validate Android installation and updates, iOS
Add to Home Screen, offline and online transitions, queued-event recovery,
notification denial, active-trip update deferral, RTL layouts, and pending-event
preservation across reloads.

## Documentation

- [MVP scope and domain rules](./MVP_SCOPE.md)
- [Asset inventory and guidance](./ASSETS.md)
- [Landing-page component map](./src/components/landing/README.md)
- [Repository engineering instructions](./AGENTS.md)
