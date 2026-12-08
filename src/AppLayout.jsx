import Dashboard from "./features/dashboard/Dashboard";
import TripList from "./features/trips/TripList";

function AppLayout() {
  return (
    <main className="app-layout">
      <Dashboard />
      <TripList />
    </main>
  );
}

export default AppLayout;
