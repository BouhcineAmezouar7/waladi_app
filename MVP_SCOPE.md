# Wladi V1 MVP scope

## Roles and product features

V1 supports school administrators, parents, teachers, drivers, and bus attendants. Its essential features are transportation updates, published homework, published upcoming exams, and a unified calendar.

## Account activation

Each school has an independent installation. The first administrator is provisioned during setup. Administrators create students, classes, and assignments, then invite parents, teachers, drivers, and attendants. Invitees activate accounts; verified guardian links determine which children a parent may access. Public registration and self-assigned privileged roles are not supported.

## Transportation

Reusable routes and ordered stops are separate from dated trips. Trips use `SCHEDULED → IN_PROGRESS → SAFETY_CHECK → COMPLETED`, with interruption and cancellation states. Drivers manage the vehicle, route, checklist, and incidents while stopped. Attendants manage passenger boarding, school arrival, authorized handover, reconciliation, and the physical empty-vehicle check.

Pure rules in `src/lib/mock/transport.ts` reject duplicate or wrong-stop boarding, handover without boarding, unsafe cancellation, completion with unaccounted passengers, and completion without a physical safety check. Stale or missing GPS data never yields a usable live position or ETA.

## Homework, exams, and calendar

Teachers may manage records only for assigned class/subject pairs. Drafts remain hidden from parents. Publishing creates mock notifications and source-linked calendar entries; homework deadlines and exam dates are not duplicated as independent records. V1 has no submission, grades, or exam results.

## Shared mock architecture

Canonical entity types live in `src/types/domain.ts`. Academic derivation and role-scope helpers live in `src/lib/mock/academics.ts`; transport transitions live in `src/lib/mock/transport.ts`. Existing role providers still own UI demo state, so changes are not shared across devices, tabs, or independent browser sessions. NestJS integration must replace this boundary and enforce all rules server-side.

## PWA boundary

The manifest supports standalone installation. The service worker caches only safe public brand assets. Minimal pending transport events can be stored in IndexedDB with unique identifiers. Real push delivery, background GPS, secure synchronization, authentication, and conflict resolution require backend and native-platform validation.
