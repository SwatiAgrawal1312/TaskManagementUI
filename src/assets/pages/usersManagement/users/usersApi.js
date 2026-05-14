import API from "../../../../api/client";
import { bodyList, bodyRecord } from "../../../../api/responseHelpers";

export const getUsers = () => API.get("/users");

export async function listUsers() {
  const { data } = await getUsers();
  return bodyList(data.body);
}

export const getUserById = (id) => API.get(`/users/${id}`);

export async function fetchUser(id) {
  const { data } = await getUserById(id);
  return bodyRecord(data.body);
}

export const createUser = (data) => API.post("/users", data);
export const updateUser = (id, data) =>
  API.put(`/users/update/${id}`, data);
export const updateUserStatus = (id, data) =>
  API.put(`/users/status/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
