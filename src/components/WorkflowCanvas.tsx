import React, { useCallback, useRef, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

import Sidebar from "./Sidebar";
import NodeFormPanel from "./NodeFormPanel";
import SimulationPanel from "./SimulationPanel";

import StartNode from "./nodes/StartNode";
import TaskNode from "./nodes/TaskNode";
import ApprovalNode from "./nodes/ApprovalNode";
import AutomatedNode from "./nodes/AutomatedNode";
import EndNode from "./nodes/EndNode";

import { v4 as uuidv4 } from "uuid";

// 🔥 NODE TYPES
const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

// 🔥 INITIAL DATA
const initialNodes = [
  {
    id: "1",
    type: "start",
    position: { x: 250, y: 50 },
    data: { label: "Start Process" },
  },
];

const initialEdges: any[] = [];

export default function WorkflowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [selectedNode, setSelectedNode] = useState<any>(null);

  const reactFlowWrapper = useRef<any>(null);

  // 🔥 CONNECT EDGES
  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  // 🔥 NODE CLICK
  const onNodeClick = (_: any, node: any) => {
    setSelectedNode(node);
  };

  // 🔥 UPDATE NODE
  const updateNode = (updatedNode: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === updatedNode.id ? updatedNode : node
      )
    );
  };

  // 🔥 DRAG OVER
  const onDragOver = (event: any) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // 🔥 DROP NODE
  const onDrop = (event: any) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const position = {
      x: event.clientX - 200,
      y: event.clientY,
    };

    const newNode = {
      id: uuidv4(),
      type,
      position,
      data: { label: `${type} node` },
    };

    setNodes((nds) => nds.concat(newNode));
  };

  // 🔥 VALIDATION ENGINE
  const validateWorkflow = () => {
    const hasStart = nodes.some((n) => n.type === "start");
    if (!hasStart) return "Start node missing";

    if (edges.length === 0) return "No connections found";

    return null;
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* CANVAS */}
      <div
        style={{ flexGrow: 1 }}
        ref={reactFlowWrapper}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      {/* FORM PANEL */}
      <NodeFormPanel
        selectedNode={selectedNode}
        onUpdate={updateNode}
      />

      {/* SIMULATION PANEL */}
      <SimulationPanel
        nodes={nodes}
        edges={edges}
        validateWorkflow={validateWorkflow}
      />
    </div>
  );
}