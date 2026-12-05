import type { GPSPosition, SafetyCheck, Trip, TripPassenger, TripStatus } from "@/types/domain";

export type DomainResult<T> = { ok: true; value: T } | { ok: false; error: string };
const ok = <T>(value: T): DomainResult<T> => ({ ok: true, value });
const fail = <T>(error: string): DomainResult<T> => ({ ok: false, error });

const allowedTripTransitions: Record<TripStatus, readonly TripStatus[]> = {
  SCHEDULED: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["INTERRUPTED", "SAFETY_CHECK"],
  INTERRUPTED: ["IN_PROGRESS", "SAFETY_CHECK"],
  SAFETY_CHECK: ["COMPLETED", "INTERRUPTED"],
  COMPLETED: [],
  CANCELLED: [],
};

export function transitionTrip(trip: Trip, next: TripStatus, passengers: readonly TripPassenger[], safetyCheck?: SafetyCheck): DomainResult<Trip> {
  if (!allowedTripTransitions[trip.status].includes(next)) return fail(`INVALID_TRIP_TRANSITION:${trip.status}:${next}`);
  const tripPassengers = passengers.filter((passenger) => passenger.tripId === trip.id);
  if (next === "CANCELLED" && tripPassengers.some((passenger) => passenger.status === "BOARDED" || passenger.status === "HANDOVER_FAILED")) return fail("PASSENGERS_REQUIRE_SUPERVISION");
  if (next === "COMPLETED") {
    if (!safetyCheck || safetyCheck.tripId !== trip.id || !safetyCheck.vehicleEmpty) return fail("PHYSICAL_SAFETY_CHECK_REQUIRED");
    if (tripPassengers.some((passenger) => !["EXCUSED", "NO_SHOW", "ARRIVED_AT_SCHOOL", "HANDED_OVER"].includes(passenger.status))) return fail("PASSENGERS_REQUIRE_RECONCILIATION");
  }
  return ok({ ...trip, status: next, safetyCheckId: safetyCheck?.id ?? trip.safetyCheckId, endedAt: next === "COMPLETED" || next === "CANCELLED" ? new Date().toISOString() : undefined });
}

export function boardPassenger(passenger: TripPassenger, stopId: string, occurredAt: string): DomainResult<TripPassenger> {
  if (passenger.status === "BOARDED") return fail("PASSENGER_ALREADY_BOARDED");
  if (passenger.status !== "EXPECTED") return fail("PASSENGER_NOT_EXPECTED");
  if (passenger.pickupStopId !== stopId) return fail("INCORRECT_BOARDING_STOP");
  return ok({ ...passenger, status: "BOARDED", boardedAt: occurredAt });
}

export function arriveAtSchool(passenger: TripPassenger): DomainResult<TripPassenger> {
  return passenger.status === "BOARDED" ? ok({ ...passenger, status: "ARRIVED_AT_SCHOOL" }) : fail("PASSENGER_DID_NOT_BOARD");
}

export function handOverPassenger(passenger: TripPassenger, stopId: string, occurredAt: string, authorized: boolean): DomainResult<TripPassenger> {
  if (passenger.status !== "BOARDED") return fail("PASSENGER_DID_NOT_BOARD");
  if (passenger.dropOffStopId !== stopId) return fail("INCORRECT_HANDOVER_STOP");
  return ok({ ...passenger, status: authorized ? "HANDED_OVER" : "HANDOVER_FAILED", handedOverAt: authorized ? occurredAt : undefined });
}

export function usablePosition(position: GPSPosition | undefined, trip: Trip, now = Date.now(), maxAgeMs = 120_000): GPSPosition | null {
  if (!position || position.tripId !== trip.id || trip.status !== "IN_PROGRESS" || !Number.isFinite(position.latitude) || !Number.isFinite(position.longitude)) return null;
  return now - new Date(position.recordedAt).getTime() <= maxAgeMs ? position : null;
}

export function hasAssignmentConflict(candidate: Trip, trips: readonly Trip[]): boolean {
  const at = new Date(candidate.scheduledAt).getTime();
  return trips.some((trip) => trip.id !== candidate.id && !["CANCELLED", "COMPLETED"].includes(trip.status) && Math.abs(new Date(trip.scheduledAt).getTime() - at) < 2 * 60 * 60 * 1000 && (trip.busId === candidate.busId || trip.driverId === candidate.driverId || trip.attendantId === candidate.attendantId));
}

export function exceedsCapacity(busCapacity: number, passengers: readonly TripPassenger[]): boolean {
  return passengers.length > busCapacity;
}
