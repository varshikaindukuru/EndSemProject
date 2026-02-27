
import { useParams } from "react-router-dom";
import { useTickets } from "../hooks/useTickets";

export default function TicketDetail() {
  const { id } = useParams();
  const { tickets } = useTickets();
  const ticket = tickets.find(t => t.id.toString() === id);

  if (!ticket) return <p>Ticket not found</p>;

  return (
    <div>
      <h2>{ticket.title}</h2>
      <p>{ticket.description}</p>
      <p>Status: {ticket.status}</p>
    </div>
  );
}
