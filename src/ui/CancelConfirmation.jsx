import { createPortal } from "react-dom";
import { useTrips } from "../features/trips/UseTrips";
import { cancelTrip } from "../services/apiTrips";
import { updateTrips } from "../services/helper";
import Button from "./Button";
import Loading from "./Loading";

function CancelConfirmation({ trip, onClose }) {
  const { setTrips, setLoading, setError, loading } = useTrips();

  if (loading) return <Loading />;

  return createPortal(
    <div className="modal-overlay">
      <div
        className="modal-panel cancel-panel"
        role="dialog"
        aria-modal="true"
        aria-label="تأكيد إلغاء الرحلة"
      >
        <h1>هل أنت متأكد من إلغاء الرحلة؟</h1>
        <p className="cancel-description">
          {trip.id} : {trip.passenger_name}
        </p>
        <div className="modal-actions">
          <Button
            className="button-danger"
            onClick={async () => {
              try {
                setLoading(true);
                const newTrip = { ...trip, status: "cancelled" };
                await cancelTrip(trip.id, {
                  status: "cancelled",
                });

                updateTrips(setTrips, newTrip);

                onClose();
              } catch (err) {
                setError(err.message);
              } finally {
                setLoading(false);
              }
            }}
          >
            نعم، إلغاء الرحلة
          </Button>

          <Button className="button-secondary" onClick={onClose}>
            تراجع
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default CancelConfirmation;
