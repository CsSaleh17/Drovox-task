import { tripsHelper } from "../../services/helper";
import { useTrips } from "../trips/UseTrips";
import Nav from "./Nav";

function Dashboard() {
  const { trips } = useTrips();

  if (!trips.length) return;

  const {
    scheduledLen,
    assignedLen,
    inProgressLen,
    cancelledLen,
    completedLen,
    scheduledLenNoDriver,
  } = tripsHelper(trips);

  return (
    <div className="dashboard">
      <Nav />
      <main className="dashboard-content">
        <div className="dashboard-summary">
          <h3 className="dashboard-date">الثلاثاء, 15 ديسمبر 2026</h3>
          <h3 className="dashboard-time">09:30 ص</h3>
          <h2 className="summary-title">ملخص الرحلات اليومية</h2>
          <ul className="summary-grid">
            <li className="summary-card summary-scheduled">
              مجدولة
              <span className="summary-count">{scheduledLen}</span>
            </li>
            <li className="summary-card summary-assigned">
              تم التعيين
              <span className="summary-count">{assignedLen}</span>
            </li>
            <li className="summary-card summary-progress">
              قيد التنفيذ
              <span className="summary-count">{inProgressLen}</span>
            </li>
            <li className="summary-card summary-completed">
              مكتملة
              <span className="summary-count">{completedLen}</span>
            </li>
            <li className="summary-card summary-cancelled">
              ملغاة
              <span className="summary-count">{cancelledLen}</span>
            </li>
            <li className="summary-card summary-upcoming">
              قادمة بلا سائق
              <span className="summary-count">{scheduledLenNoDriver}</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
