const onDragStart = (event: any, nodeType: string) => {
  event.dataTransfer.setData("application/reactflow", nodeType);
  event.dataTransfer.effectAllowed = "move";
};

export default function Sidebar() {
  return (
    <aside style={{ width: 200, padding: 10, borderRight: "1px solid #ddd" }}>
      <h3>Nodes</h3>

      <div draggable onDragStart={(e) => onDragStart(e, "start")}>Start Node</div>
      <div draggable onDragStart={(e) => onDragStart(e, "task")}>Task Node</div>
      <div draggable onDragStart={(e) => onDragStart(e, "approval")}>Approval Node</div>
      <div draggable onDragStart={(e) => onDragStart(e, "automated")}>Automated Node</div>
      <div draggable onDragStart={(e) => onDragStart(e, "end")}>End Node</div>
    </aside>
  );
}