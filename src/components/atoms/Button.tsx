export default function Button({ label, onClick }: any) {
  return (
    <button onClick={onClick} style={{ padding: 10, background: "blue", color: "white" }}>
      {label}
    </button>
  );
}