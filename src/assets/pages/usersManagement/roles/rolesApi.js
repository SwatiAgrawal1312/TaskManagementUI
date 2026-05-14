import API from "../../../../api/client";
import { bodyList, bodyRecord } from "../../../../api/responseHelpers";

export const getRoles = () => API.get("/roles");

export async function listRoles() {
  const { data } = await getRoles();
  return bodyList(data.body);
}

export const getRoleById = (id) => API.get(`/roles/${id}`);

export async function fetchRole(id) {
  const { data } = await getRoleById(id);
  return bodyRecord(data.body);
}

export const createRole = (payload) => API.post("/roles", payload);
export const updateRole = (id, payload) =>
  API.put(`/roles/update/${id}`, payload);
export const deleteRole = (id) => API.delete(`/roles/${id}`);
