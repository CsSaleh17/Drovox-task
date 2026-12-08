import { createContext, useContext, useEffect, useState } from "react";
import { getTrips } from "../../services/apiTrips";
import ErrorModal from "../../ui/ErrorModal";

const ContextTrips = createContext();

function ContextTripsProvider({ children }) {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    (async () => {
      try {
        setLoading(true);
        const trips = await getTrips();

        setTrips(
          trips.map((trip) => ({ ...trip, passengers: +trip.passengers })),
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <ContextTrips.Provider
      value={{
        trips,
        setTrips,
        loading,
        setLoading,
        error,
        setError,
      }}
    >
      {children}
      {error && <ErrorModal error={error} />}
    </ContextTrips.Provider>
  );
}

function useTrips() {
  const context = useContext(ContextTrips);
  if (context === undefined) throw new Error("Context used out of range!");
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { ContextTripsProvider, useTrips };
