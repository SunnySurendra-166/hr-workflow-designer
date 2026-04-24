import { Handle, Position } from "reactflow";

export default function AutomatedNode({ data }: any) {
  return (
    <div style={{ border: "2px solid purple", padding: 10, borderRadius: 10 }}>
      <strong>Automated</strong>
      <div>{data.label}</div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}