import api from "@/api/api";

// Buscar todos
export async function getUsers() {
  const res = await api.get("/users");
  return res.data;
}

// Criar
export async function createUser(data) {
  const res = await api.post("/users", data);
  return res.data;
}

export async function getUserById(id) {
  const res = await api.get(`/users/${id}`);
  return res.data;
}

export async function updateUser(id, data) {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
}

export async function deleteUser(id) {
  const res = await api.delete(`/users/${id}`);
  return res.data;
}