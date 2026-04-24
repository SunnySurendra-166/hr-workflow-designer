import ReactFlow, { addEdge, Background } from "reactflow";
import { useState } from "react";
import Sidebar from "./Sidebar";
import SimulationPanel from "./panels/SimulationPanel";
import NodeFormPanel from "./panels/NodeFormPanel";
import AutomatedNode from "./nodes/AutomatedNode";
import EndNode from "./nodes/EndNode";

const nodeTypes = {
  automated: AutomatedNode,
  end: EndNode,
};

export default function WorkflowCanvas() {
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const onConnect = (params: any) => setEdges((eds) => addEdge(params, eds));

  const onDragStart = (event: any, nodeType: string) => {
    event.dataTransfer.setData("type", nodeType);
  };

  const onDrop = (event: any) => {
    const type = event.dataTransfer.getData("type");

    const newNode = {
      id: Date.now().toString(),
      type,
      position: { x: 200, y: 100 },
      data: { label: type }
    };

    setNodes((nds) => [...nds, newNode]);
  };

  const validateWorkflow = () => {
    if (!nodes.some(n => n.type === "start")) return "Start node missing";
    if (edges.length === 0) return "No connections";
    return null;
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar onDragStart={onDragStart} />

      <div style={{ flex: 1 }} onDrop={onDrop} onDragOver={(e) => e.preventDefault()}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          onNodeClick={(_, node) => setSelectedNode(node)}
        >
          <Background />
        </ReactFlow>
      </div>

      <NodeFormPanel selectedNode={selectedNode} updateNode={(id: any, data: any) => {
        setNodes(nodes.map(n => n.id === id ? { ...n, data } : n));
      }} />

      <SimulationPanel nodes={nodes} edges={edges} validateWorkflow={validateWorkflow} />
    </div>
  );
}