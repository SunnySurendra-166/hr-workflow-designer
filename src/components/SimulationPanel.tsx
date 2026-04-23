import { useState } from "react";

export default function SimulationPanel({ nodes, edges }: any) {
  const [result, setResult] = useState<any[]>([]);

  const runSimulation = () => {
    const visited = new Set();
    const res: any[] = [];

    const traverse = (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);

      const node = nodes.find((n: any) => n.id === id);
      if (!node) return;

      res.push({ label: node.data.label, status: "executed" });

      edges
        .filter((e: any) => e.source === id)
        .forEach((e: any) => traverse(e.target));
    };

    const start = nodes.find((n: any) => n.type === "start");
    if (start) traverse(start.id);

    setResult(res);
  };

  return (
    <div style={{ width: 250, padding: 10 }}>
      <h3>Simulation</h3>
      <button onClick={runSimulation}>Run Workflow</button>

      {result.map((r, i) => (
        <div key={i}>
          {r.label} → {r.status}
        </div>
      ))}
    </div>
  );
}