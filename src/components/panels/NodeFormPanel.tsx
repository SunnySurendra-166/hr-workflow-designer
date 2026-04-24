import { useEffect, useState } from "react";
import { getAutomations } from "../../api/workflowApi";

export default function NodeFormPanel({ selectedNode, updateNode }: any) {
  const [automations, setAutomations] = useState<any[]>([]);
  const [params, setParams] = useState<any>({});

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!selectedNode) return <div>No node selected</div>;

  const handleActionChange = (actionId: string) => {
    const action = automations.find(a => a.id === actionId);
    const newParams: any = {};
    action?.params.forEach((p: string) => (newParams[p] = ""));
    setParams(newParams);

    updateNode(selectedNode.id, {
      ...selectedNode.data,
      action: actionId,
      params: newParams
    });
  };

  return (
    <div style={{ padding: 10 }}>
      <h3>{selectedNode.type}</h3>

      <input
        placeholder="Title"
        value={selectedNode.data.label || ""}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            ...selectedNode.data,
            label: e.target.value
          })
        }
      />

      {selectedNode.type === "automated" && (
        <>
          <select onChange={(e) => handleActionChange(e.target.value)}>
            <option>Select Action</option>
            {automations.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>

          {Object.keys(params).map((key) => (
            <input
              key={key}
              placeholder={key}
              onChange={(e) =>
                setParams({ ...params, [key]: e.target.value })
              }
            />
          ))}
        </>
      )}
    </div>
  );
}