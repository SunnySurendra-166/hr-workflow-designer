export const getAutomations = async () => {
  return Promise.resolve([
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] }
  ]);
};

export const simulateWorkflow = async ({ nodes }: any) => {
  const logs: any[] = [];

  nodes.forEach((node: any) => {
    logs.push({
      step: node.data.label || node.type,
      status: "executed"
    });
  });

  return new Promise((resolve) => {
    setTimeout(() => resolve(logs), 500);
  });
};