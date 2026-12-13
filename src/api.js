
const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function getHealth() {
  const response = await fetch(`${API_URL}/api/health`);
  if (!response.ok) throw new Error("Backend connection failed");
  return response.json();
}

export async function getTasks() {
  const response = await fetch(`${API_URL}/api/tasks`);
  if (!response.ok) throw new Error("Failed to load tasks");
  return response.json();
}

export async function addTask(title) {
  const response = await fetch(`${API_URL}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error("Failed to add task");
  return response.json();
}

export async function updateTask(id, completed) {
  const response = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) throw new Error("Failed to update task");
  return response.json();
}

export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete task");
  return response.json();
}
