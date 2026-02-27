
export default function StatusBadge({ status }) {
  const colors = {
    open: "green",
    pending: "orange",
    closed: "gray",
  };

  return (
    <span style={{ fontWeight: "bold", color: colors[status] || "black" }}>
      {status}
    </span>
  );
}
