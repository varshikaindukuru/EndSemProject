
import { TicketProvider } from "./context/TicketContext";
import AppRoutes from "./routes";
import './App.css';

export default function App() {
  return (
    <TicketProvider>
      <AppRoutes />
    </TicketProvider>
  );
}
