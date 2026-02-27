// src/hooks/useTickets.js
import { useTicketContext } from "../context/TicketContext";

export const useTickets = () => {
  const context = useTicketContext();
  if (!context) {
    throw new Error("useTickets must be used within a TicketProvider");
  }

  const { state, dispatch } = context;

  const loadTickets = async () => {
    dispatch({ type: "LOAD_TICKETS" });
    try {
      const res = await fetch("/api/tickets"); // mock API
      const data = await res.json();
      dispatch({ type: "LOAD_SUCCESS", payload: data });
    } catch (err) {
      dispatch({ type: "LOAD_ERROR", payload: err.message });
    }
  };

  const addTicket = (ticket) => {
    dispatch({ type: "ADD_TICKET", payload: ticket });
  };

  const updateTicket = (ticket) => {
    dispatch({ type: "UPDATE_TICKET", payload: ticket });
  };

  return { ...state, loadTickets, addTicket, updateTicket };
};