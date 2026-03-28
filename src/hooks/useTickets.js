// src/hooks/useTickets.jsx
import { useTicketContext } from "../context/TicketContext";

const STORAGE_KEY = "support_tickets";

export const useTickets = () => {
  const context = useTicketContext();

  if (!context) {
    throw new Error("useTickets must be used within a TicketProvider");
  }

  const { state, dispatch } = context;

  const loadTickets = async () => {
    dispatch({ type: "LOAD_TICKETS" });

    try {
      const savedTickets = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      dispatch({ type: "LOAD_SUCCESS", payload: savedTickets });
    } catch (err) {
      dispatch({ type: "LOAD_ERROR", payload: err.message });
    }
  };

  const addTicket = (ticket) => {
    const updatedTickets = [...state.tickets, ticket];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTickets));
    dispatch({ type: "ADD_TICKET", payload: ticket });
  };

  const updateTicket = (ticket) => {
    const updatedTickets = state.tickets.map((t) =>
      t.id === ticket.id ? ticket : t
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTickets));
    dispatch({ type: "UPDATE_TICKET", payload: ticket });
  };

  return { ...state, loadTickets, addTicket, updateTicket };
};