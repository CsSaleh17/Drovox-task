import { CURRENT_TIME } from "../constants/constant";

export function tripsHelper(trips) {
  const scheduledLen = trips.filter(
    (trip) => trip.status === "scheduled",
  ).length;

  const scheduledLenNoDriver = trips.filter(
    (trip) =>
      new Date(trip.start_time) > CURRENT_TIME &&
      trip.status === "scheduled" &&
      trip.driver_id === null,
  ).length;

  const assignedLen = trips.filter((trip) => trip.status === "assigned").length;

  const inProgressLen = trips.filter(
    (trip) => trip.status === "in_progress",
  ).length;

  const cancelledLen = trips.filter(
    (trip) => trip.status === "cancelled",
  ).length;

  const completedLen = trips.filter(
    (trip) => trip.status === "completed",
  ).length;

  return {
    scheduledLen,
    assignedLen,
    inProgressLen,
    cancelledLen,
    completedLen,
    scheduledLenNoDriver,
  };
}

export function checkNoConflict(trip, driver, trips) {
  const driverTrips = trips.filter(
    (t) =>
      t.driver_id === driver.id && t.status !== "cancelled" && t.id !== trip.id,
  );

  const newStart = new Date(trip.start_time).getTime();
  const newEnd = newStart + trip.duration_min * 60 * 1000;
  const buffer = 15 * 60 * 1000;

  const conflictTrip = driverTrips.find((t) => {
    const existingStart = new Date(t.start_time).getTime();
    const existingEnd = existingStart + t.duration_min * 60 * 1000;

    return !(
      newEnd + buffer <= existingStart || newStart >= existingEnd + buffer
    );
  });

  return {
    hasNoConflict: !conflictTrip,
    conflictTripId: conflictTrip?.id ?? null,
  };
}

export const updateTrips = (setTrips, newTrip) =>
  setTrips((pTrip) =>
    pTrip.map((trip) => (trip.id === newTrip.id ? newTrip : trip)),
  );
