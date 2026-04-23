import { Handle, Position } from "reactflow";

export default function StartNode({ data }: any) {
  return (
    <div style={{ border: "2px solid green", padding: 10 }}>
      <strong>Start</strong>
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}