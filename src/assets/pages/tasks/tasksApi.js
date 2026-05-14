import API from "../../../api/client";
import { bodyList, bodyRecord } from "../../../api/responseHelpers";

export const getTasks = () => API.get("/tasks");

export async function listTasks() {
  const { data } = await getTasks();
  return bodyList(data.body);
}

export const getTaskById = (id) => API.get(`/tasks/${id}`);

export async function fetchTask(id) {
  const { data } = await getTaskById(id);
  return bodyRecord(data.body);
}

export const createTask = (payload) => API.post("/tasks", payload);
export const updateTask = (id, payload) =>
  API.put(`/tasks/update/${id}`, payload);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
