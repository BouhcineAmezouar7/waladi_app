# Wladi

Wladi is a localized, frontend-only Moroccan EdTech demonstration for families,
students, teachers, schools, transport teams, and platform administrators. It
uses the Next.js App Router with English and Arabic routes, RTL support, and
interactive mock workflows that are intentionally isolated from real services.

## Technology

- Next.js 16.4 and React 19
- TypeScript with strict checking
- Tailwind CSS v4
- next-intl with English and Arabic messages
- React Hook Form and Zod
- Framer Motion and Lucide React

## Structure

```text
src/
├── app/[locale]/
│   ├── (public)/              # Landing page
│   ├── (auth)/auth/           # Authentication demonstrations
│   ├── (dashboard)/           # Seven role workspaces
│   ├── onboarding/            # Parent onboarding
│   └── [...rest]/             # Localized 404 fallback
├── components/
│   ├── landing/               # Landing sections and section artwork
│   ├── auth/                  # Forms, screens, modal, and shared auth UI
│   ├── dashboard/             # Shared shell plus role-specific workspaces
│   ├── errors/                # Animated 404 composition
│   └── ui/                    # Cross-feature UI primitives
├── data/                           # Typed fictional datasets
├── i18n/                           # Routing, navigation, and request config
├── lib/                            # Utilities, validation, and mock auth service
└── types/                          # Shared domain types
messages/                          # Base and dashboard locale messages
public/                            # Local runtime artwork
scripts/verify-static.mjs          # Translation and asset integrity checks
```

Route files stay focused on routing and composition. Interactive demo state is
owned by each role's layout-level provider, while typed static records live in
`src/data/`. Future API clients can replace those data/provider boundaries
without rewriting presentational components.

## Frontend routes

Every route is prefixed with `/en` or `/ar`.

| Area | Routes |
| --- | --- |
| Public | `/`, localized 404 fallback |
| Authentication | `/auth/[role]/login`, parent and school registration, student activation, invitations, verification, recovery, pending, error, and access-denied screens |
| Onboarding | `/onboarding/parent` |
| Parent | `/parent` plus children, academics, attendance, homework, timetable, calendar, messages, notifications, transport, and settings |
| School | `/school` plus people, academics, communication, reports, requests, settings, and transport management |
| Teacher | `/teacher` plus classes, students, attendance, grades, exams, homework, resources, timetable, communication, reports, and settings |
| Student | `/student` plus classes, subjects, homework, grades, exams, resources, attendance, timetable, calendar, messages, achievements, profile, assistant, notifications, and settings |
| Driver | `/driver` plus trip, route, stops, bus, history, incidents, notifications, and settings |
| Attendant | `/attendant` plus trip, boarding, drop-off, scanning, students, history, incidents, notifications, and settings |
| Super admin | `/admin` plus schools, applications, users, roles, subscriptions, support, incidents, activity, analytics, notifications, and settings |

Supported public authentication roles are parent, teacher, student, school, and
transport. Super admin registration is deliberately not exposed.

## Internationalization

`messages/en.json` and `messages/ar.json` contain the landing and authentication
messages. Their matching `*.additions.json` files contain dashboard and error
namespaces. `src/i18n/request.ts` merges the pair for the active locale.

The locale layout sets `lang`, `dir`, Arabic fonts, shared number/date formats,
and localized metadata. Use `@/i18n/navigation` for internal links and routing so
the active locale is preserved.

## Development and verification

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run verify:static
npm run verify
npm run build
```

`verify:static` checks English/Arabic message parity, literal asset references,
and byte-identical public assets. The project currently has no browser-free unit
test suite. Browser testing remains opt-in under `AGENTS.md`.

## Demonstration boundaries

- Authentication does not create accounts, cookies, tokens, or sessions.
- Dashboard state is in memory and resets after a full reload.
- Transport movement, attendance, grades, approvals, subscriptions, exports,
  notifications, and activity records are illustrative only.
- Frontend role separation is not authorization. Real access control must be
  enforced by the future backend.
- All people, schools, contact details, and child records are fictional.

## Future backend integration

Replace the mock authentication service, role providers, and typed datasets with
authenticated NestJS API clients. Server-side authorization must protect every
role and resource; PostgreSQL/Prisma must own persistence and relationships; and
real-time transport or notification features must use authenticated channels.
Payments, email delivery, file storage, auditing, and emergency workflows also
require dedicated backend services and operational review.

Asset ownership and runtime usage are documented in [ASSETS.md](./ASSETS.md).
Engineering and design rules are documented in [AGENTS.md](./AGENTS.md).
