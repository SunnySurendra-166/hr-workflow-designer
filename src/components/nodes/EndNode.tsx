import { Handle, Position } from "reactflow";

export default function EndNode({ data }: any) {
  return (
    <div style={{ border: "2px solid red", padding: 10, borderRadius: 10 }}>
      <strong>End</strong>
      <div>{data.label}</div>

      <Handle type="target" position={Position.Top} />
    </div>
  );
}