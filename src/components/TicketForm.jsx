import { useState } from "react";
import { useTickets } from "../hooks/useTickets";   // <-- this is required

export default function TicketForm() {
  const { addTicket } = useTickets();
  const [form, setForm] = useState({ title: "", description: "", status: "open" });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    addTicket({ ...form, id: Date.now() });
    setForm({ title: "", description: "", status: "open" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Ticket Title"
        required
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Ticket Description"
        required
      />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="open">Open</option>
        <option value="pending">Pending</option>
        <option value="closed">Closed</option>
      </select>
      <button type="submit">Create Ticket</button>
    </form>
  );
}
