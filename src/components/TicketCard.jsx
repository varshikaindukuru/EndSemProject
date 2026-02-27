
import StatusBadge from "./StatusBadge";


export default function TicketCard({ ticket }) {
  return (
    <div className="ticket-card">
      <h3>{ticket.title}</h3>
      <p>{ticket.description}</p>
      <StatusBadge status={ticket.status} />
    </div>
  );
}
