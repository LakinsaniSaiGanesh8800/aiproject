const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;


// Fetch list of workflows from backend
export async function fetchWorkflows() {
  const response = await fetch(`${API_BASE_URL}/workflows/list`);
  if (!response.ok) {
    throw new Error('Failed to fetch workflows');
  }
  return response.json();
}

// Create/save a new workflow
export async function createWorkflow(data) {
  const response = await fetch(`${API_BASE_URL}/workflows/save`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to create workflow');
  }
  return response.json();
}

// Run a workflow
export async function runWorkflow(data) {
  const response = await fetch(`${API_BASE_URL}/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to run workflow');
  }
  return response.json();
}

// Upload a document file to backend
export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload document');
  }
  return response.json();
}
