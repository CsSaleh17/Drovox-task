import { CONST_PRICE } from "../../constants/constant";
import Buttons from "../../ui/Buttons";
import { useDerivers } from "../drivers/UseDerivers";

function TripRow({ trip }) {
  const { derivers } = useDerivers();

  const price =
    trip.passengers >= 6
      ? CONST_PRICE(trip.distance_km) + CONST_PRICE(trip.distance_km) * 0.15
      : CONST_PRICE(trip.distance_km);

  const deriver = derivers?.find((d) => d.id === trip.driver_id);

  const status =
    trip.status === "scheduled"
      ? "مجدولة"
      : trip.status === "assigned"
        ? "تم التعيين"
        : trip.status === "in_progress"
          ? "قيد التنفيذ"
          : trip.status === "completed"
            ? "مكتملة"
            : "ملغاة";

  return (
    <li className="trip-card">
      <div className="trip-header">
        <div className="trip-passenger">
          <p className="trip-id">{trip.id}</p>
          <h3 className="trip-name">{trip.passenger_name}</h3>
        </div>
        <h2 className={`trip-status status-${trip.status}`}>{status}</h2>
      </div>
      <div className="trip-details">
        <p className="trip-time">
          {new Date(trip.start_time).toLocaleTimeString("ar-SA", {
            timeZone: "Asia/Riyadh",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
        <p className="trip-passengers">{`${trip.passengers > 1 ? `${trip.passengers} ركاب` : "راكب واحد"}`}</p>
        <p className="trip-price">{`${Math.max(price, 20).toFixed(2)} ⃁`}</p>
      </div>
      <p className="trip-route">
        {trip.pickup} &larr; {trip.dropoff}
      </p>
      <p className="trip-driver">{`السائق : ${deriver?.name ? deriver.name : "لم يتم التعيين"}`}</p>
      <Buttons trip={trip} />
    </li>
  );
}

export default TripRow;
