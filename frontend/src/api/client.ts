const API_BASE = "http://127.0.0.1:8000";

export async function fetchProjects() {
  const response = await fetch(`${API_BASE}/projects`);
  if (!response.ok) {
    throw new Error("Failed to load projects");
  }
  return response.json();
}

export async function translatePage(projectId: string, pageNumber: number) {
  const response = await fetch(`${API_BASE}/projects/${projectId}/pages/${pageNumber}/translate`, {
    method: "POST"
  });
  if (!response.ok) {
    throw new Error("Failed to translate page");
  }
  return response.json();
}

export async function exportBundle(projectId: string, format: "docx" | "pdf") {
  const response = await fetch(`${API_BASE}/projects/${projectId}/export`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ format })
  });
  if (!response.ok) {
    throw new Error("Failed to export bundle");
  }
  return response.json();
}
