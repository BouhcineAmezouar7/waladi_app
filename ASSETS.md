# Wladi visual assets

All runtime image assets are stored locally under `public/`; the application has
no external image hotlinks. The raster artwork was created for Wladi with
OpenAI's image-generation tool and requires no external stock attribution.

## Brand

| File | Purpose |
| --- | --- |
| `public/logo/logo-icon.svg` | Primary Wladi symbol used in navigation and authentication |

## Landing page

| Directory | Files | Purpose |
| --- | --- | --- |
| `public/images/hero/` | `mother-child.png` | Hero family cutout |
| `public/images/decorations/` | `backpack.png`, `book.png`, `pencil.png`, `star.png` | Layered hero decorations selected dynamically by filename |
| `public/images/features/` | `learning-cluster.png`, `school-day-island.png` | Service illustrations |
| `public/images/services/` | `achievement-cluster.png`, `homework-kit.png`, `school-bus.png`, `school-route.png`, `services-siblings.png`, `speech-bubbles.png` | Services, transport, academic, and FAQ artwork |
| `public/images/family/` | `siblings.png` | Family section photography |
| `public/images/academic/` | `achievement-girl.png` | Academic progress photography |
| `public/images/how-it-works/` | `account-mother-daughter.png`, `home-school-route.png`, `how-it-works-bus.png` | How-it-works sequence artwork |
| `public/images/school/` | `teacher.png` | School operations illustration |
| `public/images/cta/` | `celebrating-children.png`, `celebration-rosette.png`, `graduation-cap-diploma.png` | Final CTA composition |

## Authentication

| Directory | Files | Purpose |
| --- | --- | --- |
| `public/images/auth/roles/` | `parent.png`, `teacher.png`, `student.png`, `school.png`, `transport.png` | Role-selection modal artwork |
| `public/images/auth/illustrations/` | `parent-auth.webp`, `teacher-auth.webp`, `student-auth.webp`, `school-auth.webp`, `transport-auth.webp`, `verify-email.webp`, `reset-password.webp`, `invitation.webp` | Original transparent 3D authentication illustrations; the parent family is shared by login and registration |

## Dashboards

| Directory | Files | Purpose |
| --- | --- | --- |
| `public/images/dashboard/` | `family.webp`, `yassine.webp`, `salma.webp`, `teacher.webp`, `school-bus.svg` | Parent overview artwork plus the bus shared by driver, attendant, and 404 experiences |
| `public/images/dashboard/school/` | `school-banner.webp`, `school-bus.webp` | School overview banner and transport illustration |
| `public/images/dashboard/teacher/` | `teacher-banner.webp`, `teacher-avatar.webp`, `class-art.webp` | Teacher overview, profile, and class artwork |
| `public/images/dashboard/student/` | `student-banner.webp`, `student-avatar.webp`, `reading-star.webp`, `homework-hero.webp`, `attentive-student.webp`, `encouragement.webp` | Student overview, profile, achievements, and encouragement artwork |
| `public/images/dashboard/driver/` | `driver.webp` | Driver profile artwork |
| `public/images/dashboard/attendant/` | `transport.webp` | Attendant profile artwork |
| `public/images/dashboard/admin/` | `school-network.svg` | Super admin overview illustration of the fictional school network |

## Error pages

| Directory | Files | Purpose |
| --- | --- | --- |
| `public/images/errors/` | `route-landscape.svg`, `wrong-turn-sign.svg` | Layered animated artwork for the localized 404 page; the bus uses the shared dashboard asset |

Code-native SVG, HTML, and Tailwind compositions provide the maps, routes,
waves, dashboard previews, doodles, organic shapes, and Moroccan skyline.

## Audit status

- Every listed asset has a confirmed source reference, including dynamically selected decorations and student achievement artwork.
- The formerly duplicated transport bus SVG is now one shared asset.
- No byte-identical duplicate assets remain.
- No missing or uncertain assets remain.
