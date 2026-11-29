# Landing page structure

Each landing-page feature owns its section and dedicated child components.

| Feature | Folder | Main component | Dedicated children |
| --- | --- | --- | --- |
| Navbar | `navbar/` | `Navbar.tsx` | — |
| Hero | `hero/` | `HeroSection.tsx` | `HeroVisual.tsx`, `HeroPhonePreview.tsx` |
| Services | `services/` | `ServicesSection.tsx` | `ServiceCard.tsx`, `ServiceArtwork.tsx`, `ServiceReveal.tsx` |
| Transportation | `transport/` | `BusTrackingSection.tsx` | `TransportJourney.tsx`, `JourneyScene.tsx`, `SchoolDayStrip.tsx`, `journey-data.ts` |
| Family | `family/` | `FamilySection.tsx` | `FamilyConstellation.tsx` |
| Academic | `academic/` | `AcademicSection.tsx` | `AcademicLearningTrail.tsx` |
| How it works | `how-it-works/` | `HowItWorksSection.tsx` | — |
| Schools | `schools/` | `ForSchoolsSection.tsx` | `SchoolOperationsCollage.tsx` |
| FAQ | `faq/` | `FAQSection.tsx` | — |
| CTA | `cta/` | `CTASection.tsx` | `CTAVisual.tsx` |
| Footer | `footer/` | `Footer.tsx` | — |

Landing-page composition imports each main component directly, so searching for
the filename leads to the implementation without an extra barrel layer.
Components used by multiple sections remain in `components/ui/` or
`components/illustrations/`.
