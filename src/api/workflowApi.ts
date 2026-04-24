export const getAutomations = async () => {
  return [
    {
      id: "send_email",
      label: "Send Email",
      params: ["to", "subject"],
    },
    {
      id: "generate_doc",
      label: "Generate Document",
      params: ["template", "recipient"],
    },
  ];
};

export const simulateWorkflow = async (workflow: any) => {
  return workflow.nodes.map((node: any) => ({
    step: node.data.label,
    status: "executed",
  }));
};