import { useEffect, useState } from "react";
import { getAutomations } from "../../api/workflowApi";

export default function NodeFormPanel({ selectedNode, onUpdate }: any) {
  const [formData, setFormData] = useState<any>({});
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    if (selectedNode) {
      setFormData(selectedNode.data || {});
    }
  }, [selectedNode]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!selectedNode) {
    return (
      <div style={{ width: 250, padding: 10 }}>
        <h3>No node selected</h3>
      </div>
    );
  }

  const handleChange = (key: string, value: any) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSave = () => {
    onUpdate({
      ...selectedNode,
      data: formData,
    });
  };

  return (
    <div style={{ width: 250, padding: 10 }}>
      <h3>{selectedNode.type.toUpperCase()} Node</h3>

      {/* COMMON FIELD */}
      <input
        placeholder="Title"
        value={formData.label || ""}
        onChange={(e) => handleChange("label", e.target.value)}
      />

      {/* TASK NODE */}
      {selectedNode.type === "task" && (
        <>
          <input
            placeholder="Description"
            value={formData.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
          />

          <input
            placeholder="Assignee"
            value={formData.assignee || ""}
            onChange={(e) => handleChange("assignee", e.target.value)}
          />

          <input
            placeholder="Due Date"
            value={formData.dueDate || ""}
            onChange={(e) => handleChange("dueDate", e.target.value)}
          />
        </>
      )}

      {/* APPROVAL NODE */}
      {selectedNode.type === "approval" && (
        <>
          <input
            placeholder="Approver Role"
            value={formData.role || ""}
            onChange={(e) => handleChange("role", e.target.value)}
          />

          <input
            placeholder="Threshold"
            value={formData.threshold || ""}
            onChange={(e) => handleChange("threshold", e.target.value)}
          />
        </>
      )}

      {/* 🔥 AUTOMATED NODE (KEY FEATURE) */}
      {selectedNode.type === "automated" && (
        <>
          <select
            value={formData.actionId || ""}
            onChange={(e) => handleChange("actionId", e.target.value)}
          >
            <option value="">Select Action</option>
            {automations.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>

          {/* 🔥 DYNAMIC PARAMS */}
          {automations
            .find((a) => a.id === formData.actionId)
            ?.params.map((param: string) => (
              <input
                key={param}
                placeholder={param}
                value={formData[param] || ""}
                onChange={(e) => handleChange(param, e.target.value)}
              />
            ))}
        </>
      )}

      {/* END NODE */}
      {selectedNode.type === "end" && (
        <>
          <input
            placeholder="End Message"
            value={formData.message || ""}
            onChange={(e) => handleChange("message", e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={formData.summary || false}
              onChange={(e) => handleChange("summary", e.target.checked)}
            />
            Summary
          </label>
        </>
      )}

      <button onClick={handleSave}>Save</button>
    </div>
  );
}