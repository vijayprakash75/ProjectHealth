export default function Button({ children, onClick, type = "primary" }) {
  return (
    <button
      className={`btn ${type === "secondary" ? "btn-secondary" : ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
