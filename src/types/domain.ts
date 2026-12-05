export type UserRole = "SCHOOL_ADMIN" | "PARENT" | "TEACHER" | "DRIVER" | "ATTENDANT";
export type RecordStatus = "ACTIVE" | "ARCHIVED";
export type PublicationStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type TripStatus = "SCHEDULED" | "IN_PROGRESS" | "INTERRUPTED" | "SAFETY_CHECK" | "COMPLETED" | "CANCELLED";
export type PassengerStatus = "EXPECTED" | "EXCUSED" | "NO_SHOW" | "BOARDED" | "ARRIVED_AT_SCHOOL" | "HANDED_OVER" | "HANDOVER_FAILED" | "REQUIRES_RECONCILIATION";
export type TripDirection = "TO_SCHOOL" | "FROM_SCHOOL";

export interface LocalizedText { en: string; fr: string; ar: string }
export interface User { id: string; schoolId: string; role: UserRole; name: string; email: string; active: boolean }
export interface SchoolSettings { id: string; name: string; shortName: string; timezone: "Africa/Casablanca"; trackingApproved: boolean }
export interface Student { id: string; schoolId: string; classId: string; name: string; status: RecordStatus }
export interface Guardian { id: string; userId: string; phone: string; verified: boolean }
export interface StudentGuardian { studentId: string; guardianId: string; relationship: string; verified: boolean }
export interface PickupAuthorization { id: string; studentId: string; name: string; phone: string; active: boolean }
export interface SchoolClass { id: string; schoolId: string; name: string }
export interface Subject { id: string; schoolId: string; name: LocalizedText }
export interface TeacherAssignment { id: string; teacherId: string; classId: string; subjectId: string }
export interface Bus { id: string; schoolId: string; number: string; plate: string; capacity: number; active: boolean }
export interface RouteStop { id: string; name: string; latitude?: number; longitude?: number }
export interface Route { id: string; schoolId: string; name: string; stopIds: string[]; active: boolean }
export interface StudentRouteAssignment { id: string; studentId: string; routeId: string; pickupStopId: string; dropOffStopId: string }
export interface Trip { id: string; routeId: string; busId: string; driverId: string; attendantId: string; scheduledAt: string; direction: TripDirection; status: TripStatus; safetyCheckId?: string; endedAt?: string }
export interface TripStop { id: string; tripId: string; stopId: string; order: number; scheduledAt: string }
export interface TripPassenger { id: string; tripId: string; studentId: string; pickupStopId: string; dropOffStopId: string; status: PassengerStatus; boardedAt?: string; handedOverAt?: string }
export interface TransportEvent { id: string; tripId: string; passengerId?: string; type: string; occurredAt: string; pendingSync?: boolean }
export interface SafetyCheck { id: string; tripId: string; completedBy: string; completedAt: string; vehicleEmpty: boolean }
export interface Incident { id: string; tripId: string; type: "DELAY" | "VEHICLE" | "HANDOVER" | "SAFETY" | "OTHER"; detail: string; createdAt: string; resolved: boolean }
export interface GPSPosition { id: string; tripId: string; latitude: number; longitude: number; recordedAt: string; synthetic: boolean }
export interface Homework { id: string; classId: string; subjectId: string; teacherId: string; title: string; description: string; publishedAt?: string; deadline: string; attachmentUrl?: string; status: PublicationStatus }
export interface Exam { id: string; classId: string; subjectId: string; teacherId: string; title: string; instructions: string; startsAt: string; status: PublicationStatus }
export interface CalendarEvent { id: string; schoolId: string; kind: "HOMEWORK" | "EXAM" | "SCHOOL_EVENT" | "HOLIDAY"; title: string; startsAt: string; sourceId?: string; classId?: string; status: RecordStatus }
export interface Notification { id: string; userId: string; kind: "ACADEMIC" | "TRANSPORT" | "SYSTEM"; title: string; createdAt: string; read: boolean; sourceId?: string }
