import { useCallback, useRef, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";

import type { Connection, Edge } from "reactflow";

import "reactflow/dist/style.css";

import StartNode from "./nodes/StartNode";
import TaskNode from "./nodes/TaskNode";
import ApprovalNode from "./nodes/ApprovalNode";

import Sidebar from "./Sidebar";
import NodeFormPanel from "./NodeFormPanel";
import SimulationPanel from "./SimulationPanel";

import { v4 as uuidv4 } from "uuid";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
};

const initialNodes = [
  {
    id: "1",
    position: { x: 250, y: 100 },
    data: { label: "Start Process" },
    type: "start",
  },
];

const initialEdges: Edge[] = [];

export default function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  const onNodeClick = (_: any, node: any) => {
    setSelectedNode(node);
  };

  const updateNode = (updatedNode: any) => {
    setNodes((nds) =>
      nds.map((n) => (n.id === updatedNode.id ? updatedNode : n))
    );
  };

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const bounds = reactFlowWrapper.current?.getBoundingClientRect();

    const position = {
      x: event.clientX - (bounds?.left || 0),
      y: event.clientY - (bounds?.top || 0),
    };

    const newNode = {
      id: uuidv4(),
      type,
      position,
      data: { label: `${type} node` },
    };

    setNodes((nds) => nds.concat(newNode));
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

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

      <NodeFormPanel
        selectedNode={selectedNode}
        onUpdate={updateNode}
      />

      <SimulationPanel nodes={nodes} edges={edges} />
    </div>
  );
}