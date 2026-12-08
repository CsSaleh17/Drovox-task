import { useState } from "react";
import Button from "./Button";
import AssignDriver from "../features/drivers/AssignDriver";
import { completeTrip, removeDriver, startTrip } from "../services/apiTrips";
import { useTrips } from "../features/trips/UseTrips";
import { updateTrips } from "../services/helper";
import CancelConfirmation from "./CancelConfirmation";
import Loading from "./Loading";

function Buttons({ trip }) {
  const [isAssign, setIsAssign] = useState(false);
  const [isCancel, setIsCancel] = useState(false);
  const { setTrips, loading, setLoading, setError } = useTrips();

  if (loading) return <Loading />;

  return (
    <div className="trip-actions">
      {trip.status === "scheduled" && (
        <Button className="button-primary" onClick={() => setIsAssign(true)}>
          تعيين سائق
        </Button>
      )}
      {isAssign && (
        <AssignDriver trip={trip} onClose={() => setIsAssign(false)} />
      )}
      {trip.status === "assigned" && (
        <Button
          className="button-secondary"
          onClick={async () => {
            try {
              setLoading(true);
              const newTrip = { ...trip, driver_id: null, status: "scheduled" };
              await removeDriver(trip.id, {
                driver_id: null,
                status: "scheduled",
              });

              updateTrips(setTrips, newTrip);
            } catch (err) {
              setError(err.message);
            } finally {
              setLoading(false);
            }
          }}
        >
          إزالة سائق
        </Button>
      )}
      {trip.status === "assigned" && trip.driver_id && (
        <Button
          onClick={async () => {
            try {
              setLoading(true);
              const newTrip = { ...trip, status: "in_progress" };
              await startTrip(trip.id, {
                status: "in_progress",
              });

              updateTrips(setTrips, newTrip);
            } catch (err) {
              setError(err.message);
            } finally {
              setLoading(false);
            }
          }}
        >
          بدء الرحلة
        </Button>
      )}
      {trip.status === "in_progress" && (
        <Button
          onClick={async () => {
            try {
              setLoading(true);
              const newTrip = { ...trip, status: "completed" };
              await completeTrip(trip.id, {
                status: "completed",
              });

              updateTrips(setTrips, newTrip);
            } catch (err) {
              setError(err.message);
            } finally {
              setLoading(false);
            }
          }}
        >
          إكمال الرحلة
        </Button>
      )}
      {(trip.status === "scheduled" || trip.status === "assigned") && (
        <Button
          className="button-danger-outline"
          onClick={() => setIsCancel(true)}
        >
          إلغاء الرحلة
        </Button>
      )}
      {isCancel && (
        <CancelConfirmation trip={trip} onClose={() => setIsCancel(false)} />
      )}
    </div>
  );
}

export default Buttons;
