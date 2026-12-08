import SearchPassengerName from "../features/trips/SearchPassengerName";
import FilterStatusTrip from "../features/trips/FilterStatusTrip";

function NavList({ tripsLen }) {
  return (
    <nav className="trip-nav">
      <h1 className="trip-title">رحلات اليوم</h1>
      <p className="trip-count">رحلات {tripsLen}</p>
      <div className="trip-filters">
        <SearchPassengerName />
        <FilterStatusTrip />
      </div>
    </nav>
  );
}

export default NavList;
