import { useParams, Link } from "react-router-dom";
import { useTickets } from "../hooks/useTickets";

export default function TicketDetail() {
  const { id } = useParams();
  const { tickets } = useTickets();

  const ticket = tickets.find((t) => t.id.toString() === id);

  if (!ticket) return <p>Ticket not found</p>;

  return (
    <div className="dashboard-container">
      <h2>Ticket Details</h2>

      <div className="ticket-card">
        <h3>{ticket.title}</h3>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Status:</strong> {ticket.status}</p>
      </div>

      <Link to="/">
        <button>Back to Dashboard</button>
      </Link>
    </div>
  );
}