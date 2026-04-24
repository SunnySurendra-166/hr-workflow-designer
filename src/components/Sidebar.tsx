import React from "react";

export default function Sidebar() {
  const onDragStart = (event: any, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const itemStyle = {
    padding: 10,
    border: "1px solid #333",
    borderRadius: 6,
    marginBottom: 10,
    cursor: "grab",
    background: "#f9f9f9",
    textAlign: "center" as const,
  };

  return (
    <div
      style={{
        width: 180,
        padding: 10,
        borderRight: "1px solid #ddd",
      }}
    >
      <div style={itemStyle} onDragStart={(e) => onDragStart(e, "start")} draggable>
        Start Node
      </div>

      <div style={itemStyle} onDragStart={(e) => onDragStart(e, "task")} draggable>
        Task Node
      </div>

      <div style={itemStyle} onDragStart={(e) => onDragStart(e, "approval")} draggable>
        Approval Node
      </div>

      {/* 🔥 NEW */}
      <div style={itemStyle} onDragStart={(e) => onDragStart(e, "automated")} draggable>
        Automated Node
      </div>

      <div style={itemStyle} onDragStart={(e) => onDragStart(e, "end")} draggable>
        End Node
      </div>
    </div>
  );
}