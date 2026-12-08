import { createContext, useContext, useEffect, useState } from "react";
import { getDrivers } from "../../services/apiDrivers";
import ErrorModal from "../../ui/ErrorModal";

const DeriverContext = createContext();

function DeriverContextProvider({ children }) {
  const [derivers, setDerivers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    (async () => {
      try {
        setLoading(true);
        const derivers = await getDrivers();
        setDerivers(derivers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <DeriverContext.Provider
      value={{ derivers, setDerivers, loading, setLoading, error, setError }}
    >
      {children}
      {error && <ErrorModal error={error} />}
    </DeriverContext.Provider>
  );
}

function useDerivers() {
  const context = useContext(DeriverContext);
  if (context === undefined) throw new Error("Context used out of range");
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { DeriverContextProvider, useDerivers };
