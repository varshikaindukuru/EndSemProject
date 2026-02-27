
import { createContext, useReducer, useContext } from "react";

const TicketContext = createContext();

const initialState = { tickets: [], loading: false, error: null };

function reducer(state, action) {
  switch (action.type) {
    case "LOAD_TICKETS":
      return { ...state, loading: true };
    case "LOAD_SUCCESS":
      return { ...state, loading: false, tickets: action.payload };
    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD_TICKET":
      return { ...state, tickets: [...state.tickets, action.payload] };
    case "UPDATE_TICKET":
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    default:
      return state;
  }
}

export const TicketProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <TicketContext.Provider value={{ state, dispatch }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTicketContext = () => useContext(TicketContext);
