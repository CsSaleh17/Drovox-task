import { useSearchParams } from "react-router-dom";
import Loading from "../../ui/Loading";
import NavList from "../../ui/NavList";
import TripRow from "./TripRow";
import { useTrips } from "./UseTrips";

function TripList() {
  const { trips, loading } = useTrips();
  const [searchParams] = useSearchParams();

  if (loading) return <Loading />;

  const opt = searchParams.get("status") || "all";
  const name = searchParams.get("name") || null;

  let filterdTrips = trips;

  if (opt === "scheduled")
    filterdTrips = trips.filter((trip) => trip.status === "scheduled");
  if (opt === "assigned")
    filterdTrips = trips.filter((trip) => trip.status === "assigned");
  if (opt === "in_progress")
    filterdTrips = trips.filter((trip) => trip.status === "in_progress");
  if (opt === "completed")
    filterdTrips = trips.filter((trip) => trip.status === "completed");
  if (opt === "cancelled")
    filterdTrips = trips.filter((trip) => trip.status === "cancelled");

  if (name)
    filterdTrips = filterdTrips.filter((trip) =>
      trip.passenger_name.includes(name.trim()),
    );

  const sortedTrips = [...filterdTrips].sort(
    (a, b) => new Date(a.start_time) - new Date(b.start_time),
  );

  return (
    <div className="trip-section">
      <NavList tripsLen={sortedTrips.length} />

      {!sortedTrips.length ? (
        <p>لا توجد رحلات مطابقة</p>
      ) : (
        <ul className="trip-list">
          {sortedTrips.map((trip) => (
            <TripRow key={trip.id} trip={trip} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TripList;
