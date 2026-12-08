import { BrowserRouter } from "react-router-dom";
import AppLayout from "./AppLayout";
import { DeriverContextProvider } from "./features/drivers/UseDerivers";
import { ContextTripsProvider } from "./features/trips/UseTrips";

function App() {
  return (
    <BrowserRouter>
      <DeriverContextProvider>
        <ContextTripsProvider>
          <AppLayout />
        </ContextTripsProvider>
      </DeriverContextProvider>
    </BrowserRouter>
  );
}

export default App;
