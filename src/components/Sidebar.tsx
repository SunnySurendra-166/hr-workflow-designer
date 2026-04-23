export default function Sidebar() {
  const onDragStart = (event: any, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
  };

  return (
    <aside style={{ width: 200, padding: 10, borderRight: "1px solid #ccc" }}>
      <div draggable onDragStart={(e) => onDragStart(e, "start")}>
        Start Node
      </div>
      <div draggable onDragStart={(e) => onDragStart(e, "task")}>
        Task Node
      </div>
      <div draggable onDragStart={(e) => onDragStart(e, "approval")}>
        Approval Node
      </div>
    </aside>
  );
}