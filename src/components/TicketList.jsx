
import TicketCard from "./TicketCard";
import { useTickets } from "../hooks/useTickets";
import { useEffect } from "react";

export default function TicketList() {
  const { tickets, loadTickets, loading } = useTickets();

  useEffect(() => {
    loadTickets();
  }, []);

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div>
      {tickets.map(ticket => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
}
