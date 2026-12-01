# Wladi — Frontend Engineering and Design Instructions

## Project identity

Wladi is a playful Moroccan EdTech platform connecting families, children, schools, teachers, and school transportation services.

The brand should feel joyful, warm, expressive, human, professional, and trustworthy.

## Design philosophy

Act as both a senior frontend engineer and an experienced creative art director.

Do not produce generic SaaS designs. Every landing page section must have a distinctive visual concept while remaining consistent with Wladi's identity.

Think about composition, imagery, storytelling, typography, spacing, and visual hierarchy before writing code.

Use the approved reference images in `design/references/` as visual guidance.

Inspect the existing approved components before designing new ones.

## Brand identity

Preserve the existing brand colors:

- Orange: #FF7900
- Lime green: #BBD733
- Cream: #FBF7F0
- Dark brown: #281A13
- Soft yellow: #FFF0C4
- Soft green: #EAF6C5
- Soft blue: #D5EFFC
- Soft peach: #FCE6D7

Use the existing Fraunces, Nunito, and Fredoka typography appropriately.

## Visual requirements

- Use expressive editorial headings.
- Use playful educational illustrations.
- Use high-quality human photography.
- Use creative overlapping compositions.
- Use hand-drawn decorations, stars, doodles, curved paths, organic shapes, and colorful educational objects.
- Give every section one dominant visual concept.
- Prefer meaningful visual storytelling over repetitive dashboard previews.
- Use creative asymmetric layouts.
- Maintain comfortable whitespace and readable typography.
- Make the website enjoyable for families and professional enough for schools.

## Avoid

- Generic SaaS templates.
- Repetitive two-column layouts.
- Identical cards throughout the website.
- Excessive empty space.
- Excessive shadows and gradients.
- Unnecessary glassmorphism.
- Generic line icons as the main artwork.
- Random decorative elements.
- Overly complicated layouts.
- Restrictive nested containers.
- Repeated photography across sections.

## Layout

Landing page sections should use the full available width.

Remove unnecessary PageContainer wrappers, nested maximum widths, and fixed-height layouts.

Use responsive horizontal padding.

Constrain individual text blocks when necessary for readability.

Maintain balanced compositions on desktop, tablet, and mobile.

## Assets

Inspect the entire `public/` directory before creating a design.

Reuse existing photography and illustrations whenever appropriate.

Use transparent PNG or WebP assets for layered compositions.

Use SVG for custom decorative elements.

Use Lucide React for functional interface icons, not primary artwork.

Never invent asset paths or use broken images.

If a required asset is missing, document its filename, visual description, and generation prompt.

## Animations

Use Framer Motion and lightweight Tailwind transitions.

Create intentional animations that support the section's visual story:

- Staggered entrance animations.
- Gentle floating illustrations.
- Animated handwritten lines.
- Animated route paths.
- Small rotations and spring movements.
- Scroll-based reveals.
- Interactive layout transitions.
- Playful hover effects.

Do not animate everything simultaneously.

Respect reduced-motion preferences.

## Engineering requirements

- Next.js App Router.
- TypeScript.
- Tailwind CSS v4.
- Framer Motion.
- Next.js Image.
- Lucide React.

Prefer Tailwind utilities over traditional CSS.

Keep custom CSS only for effects that cannot be implemented cleanly with Tailwind.

Keep components small, reusable, and maintainable.

Separate section-specific child components into appropriate folders.

Keep static data separate from presentation where useful.

Use Server Components by default and Client Components where required.

Do not place the entire landing page into one component.

## Architecture conventions

- Keep App Router `page.tsx` files focused on route validation and composition.
- Keep role-specific dashboard UI, state, and domain behavior inside that role's
  dashboard directory; share only components that are genuinely identical.
- Keep fictional static records in `src/data/` and frontend mock operations in
  feature providers or `src/lib/`. Do not present in-memory state as persistence.
- Use `@/i18n/navigation` for internal navigation and preserve locale prefixes.
- Keep English and Arabic message shapes identical. Run `npm run verify:static`
  after changing translations or public assets.
- Validate dynamic route input before rendering. When records can be created in
  layout-level demo state, validate the identifier shape on the server and let
  the client provider resolve the record.
- Do not expose super admin registration or treat frontend role checks as real
  authorization.
- Do not add secrets, credentials, tokens, or real child information to source.

## Verification conventions

Use `npm run verify` for the standard browser-free check (TypeScript, ESLint,
translations, and assets). Run `npm run build` only when the current user request
explicitly asks for a production build. Report any visual behavior that still
requires manual browser verification.

## Redesign workflow

When asked to redesign a component:

1. Inspect the target component and its imported dependencies.
2. Inspect relevant global styles, design tokens, and available assets.
3. Study the approved components and reference screenshots.
4. Identify the weaknesses of the current design.
5. Choose a distinctive visual concept before implementing it.
6. Implement the redesign using clean Tailwind CSS and reusable components.
7. When the user explicitly requests browser verification, render the actual page using available browser tools.
8. When explicitly requested, capture desktop and mobile screenshots.
9. When explicitly requested, inspect the screenshots and refine weak compositions, spacing, image placement, and visual hierarchy.
10. Run available lint, TypeScript, and build checks.

Do not consider a design complete simply because the code compiles.

## Scope

Only modify the requested component and its section-specific children.

Do not redesign previously approved sections.

Do not modify shared components in ways that break other sections.

Do not change business logic or implement backend features during visual redesign tasks.

Do not invent customer statistics, school partnerships, or security guarantees.

## Definition of done

The result must be visually distinctive, responsive, accessible, maintainable, and consistent with the existing Wladi brand.

Prioritize actual visual quality over the number of components, animations, or lines of code.

If browser verification is unavailable, state that clearly instead of claiming the design has been visually tested.

## Browser testing policy

Browser testing is opt-in only. Do not automatically use Playwright, Chromium,
browser automation, screenshots, or development servers. Use them only when the
user explicitly requests browser-based verification for the current task.

By default, verify work with TypeScript, ESLint, and static analysis. Do not run
a production build unless the user explicitly requests it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
