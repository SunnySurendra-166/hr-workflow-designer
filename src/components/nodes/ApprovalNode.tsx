import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }: any) {
  return (
    <div style={{ border: "2px solid orange", padding: 10 }}>
      <strong>Approval</strong>
      <div>{data.label}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}