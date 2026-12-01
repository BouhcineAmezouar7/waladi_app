# Wladi

Wladi is a localized Moroccan EdTech frontend for families, students, teachers,
schools, and school transport teams. It uses the Next.js App Router with English
and Arabic routes, RTL support, and frontend-only authentication demos.

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS v4
- next-intl
- React Hook Form and Zod
- Framer Motion

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The root route redirects to the default locale;
localized pages live under `/en` and `/ar`.

The frontend-only parent dashboard demo is available at `/en/parent` and
`/ar/parent`. The school administration dashboard is available at `/en/school`
and `/ar/school`. The teacher dashboard is available at `/en/teacher` and
`/ar/teacher`. The student dashboard is available at `/en/student` and
`/ar/student`. The bus driver dashboard is available at `/en/driver` and
`/ar/driver`. The bus attendant dashboard is available at `/en/attendant` and
`/ar/attendant`. The frontend-only super admin demonstration is available at
`/en/admin` and `/ar/admin`; it does not provide real privileged access.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The project does not currently include an automated test suite. Authentication
interactions are UI demonstrations only; no credentials, sessions, or tokens are
stored.

## Project notes

- Translation messages are in `messages/en.json`, `messages/ar.json`, and the
  corresponding dashboard `*.additions.json` files.
- Local image and logo usage is documented in `ASSETS.md`.
- Project-specific engineering and design rules are in `AGENTS.md`.
