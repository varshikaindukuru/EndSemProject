
import TicketForm from "../components/TicketForm";
import TicketList from "../components/TicketList";

export default function TicketDashboard() {
  return (
    <div>
      <h2>Support Dashboard</h2>
      <TicketForm />
      <TicketList />
    </div>
  );
}
