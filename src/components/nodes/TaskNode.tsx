import { Handle, Position } from "reactflow";

export default function TaskNode({ data }: any) {
  return (
    <div style={{ border: "2px solid blue", padding: 10 }}>
      <strong>Task</strong>
      <div>{data.label}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}