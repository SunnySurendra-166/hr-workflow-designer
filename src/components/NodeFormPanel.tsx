import { useState, useEffect } from "react";

export default function NodeFormPanel({ selectedNode, onUpdate }: any) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (selectedNode) setFormData(selectedNode.data || {});
  }, [selectedNode]);

  if (!selectedNode) return <div style={{ width: 250 }}>No node selected</div>;

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onUpdate({ ...selectedNode, data: formData });
  };

  return (
    <div style={{ width: 250, padding: 10 }}>
      <h3>{selectedNode.type}</h3>

      <input
        value={formData.label || ""}
        onChange={(e) => handleChange("label", e.target.value)}
      />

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
        </>
      )}

      {selectedNode.type === "approval" && (
        <input
          placeholder="Role"
          value={formData.role || ""}
          onChange={(e) => handleChange("role", e.target.value)}
        />
      )}

      <button onClick={handleSave}>Save</button>
    </div>
  );
}