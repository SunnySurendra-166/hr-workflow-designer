export default function Sidebar({ onDragStart }: any) {
  return (
    <div style={{ padding: 10 }}>
      <h3>Nodes</h3>

      {["start","task","approval","automated","end"].map(type => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          style={{ marginBottom: 10, border: "1px solid #333", padding: 5 }}
        >
          {type} Node
        </div>
      ))}
    </div>
  );
}