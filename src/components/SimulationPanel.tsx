import { useState } from "react";
import { simulateWorkflow } from "../api/workflowApi";
export default function SimulationPanel({ nodes, edges, validateWorkflow }: any) {
  const [logs, setLogs] = useState<any[]>([]);

  const runSimulation = async () => {
    const error = validateWorkflow();

    if (error) {
      alert(error);
      return;
    }

    const result = await simulateWorkflow({ nodes, edges });
    setLogs(result);
  };

  return (
    <div
      style={{
        width: 250,
        padding: 10,
        borderLeft: "1px solid #ddd",
      }}
    >
      <h3>Simulation</h3>

      <button onClick={runSimulation}>Run Workflow</button>

      <div style={{ marginTop: 10 }}>
        {logs.map((log, i) => (
          <div key={i}>
            {log.step} → {log.status}
          </div>
        ))}
      </div>
    </div>
  );
}