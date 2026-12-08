import { assignDeriver } from "../../services/apiTrips";
import { checkNoConflict, updateTrips } from "../../services/helper";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { useTrips } from "../trips/UseTrips";

function DeriversRow({ deriver, trip, onClose }) {
  const { trips, setTrips, loading, setLoading, setError } = useTrips();
  const { hasNoConflict, conflictTripId } = checkNoConflict(
    trip,
    deriver,
    trips,
  );

  if (loading) return <Loading />;

  async function assignD() {
    try {
      setLoading(true);
      const newTrip = { ...trip, driver_id: deriver.id, status: "assigned" };

      await assignDeriver(trip.id, newTrip);

      updateTrips(setTrips, newTrip);

      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <li className="driver-item">
      <Button
        className="driver-option"
        disabled={
          !deriver.active ||
          deriver.vehicle.seats < trip.passengers ||
          !hasNoConflict
        }
        onClick={assignD}
      >
        <span className="driver-name">{deriver.name}</span>
        <span className="driver-seats">{`عدد المقاعد : ${deriver.vehicle.seats}`}</span>
        <span className="driver-reason">
          {!deriver.active
            ? "السائق غير نشط"
            : deriver.vehicle.seats < trip.passengers
              ? "عدد المقاعد غير كافٍ"
              : !hasNoConflict
                ? `يتعارض مع الرحلة: ${conflictTripId}`
                : "متاح للتعيين"}
        </span>
      </Button>
    </li>
  );
}

export default DeriversRow;
