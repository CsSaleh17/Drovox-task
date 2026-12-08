import { createPortal } from "react-dom";
import { useDerivers } from "./UseDerivers";
import DeriversRow from "./DeriversRow";
import Loading from "../../ui/Loading";

function AssignDriver({ trip, onClose }) {
  const { derivers, loading } = useDerivers();

  if (loading) return <Loading />;

  return createPortal(
    <div className="modal-overlay">
      <div
        className="assign-driver modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label="تعيين سائق الرحلة"
      >
        <h1>تعيين سائق الرحلة</h1>
        <p>{`عدد الركاب  : ${trip.passengers} - موعد الرحلة : ${new Date(
          trip.start_time,
        ).toLocaleTimeString("ar-SA", {
          timeZone: "Asia/Riyadh",
          hour: "2-digit",
          minute: "2-digit",
        })}`}</p>
        <button className="modal-close" onClick={onClose}>
          إغلاق
        </button>
        {loading ? (
          <Loading />
        ) : (
          <ul className="driver-list">
            {derivers.map((deriver) => (
              <DeriversRow
                key={deriver.id}
                deriver={deriver}
                trip={trip}
                onClose={onClose}
              />
            ))}
          </ul>
        )}
      </div>
    </div>,
    document.body,
  );
}

export default AssignDriver;
