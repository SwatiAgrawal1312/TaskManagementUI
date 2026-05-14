import API from "../../../api/client";
import { bodyList, bodyRecord } from "../../../api/responseHelpers";

export const getProjects = () => API.get("/projects");

export async function listProjects() {
  const { data } = await getProjects();
  return bodyList(data.body);
}

export const getProjectById = (id) => API.get(`/projects/${id}`);

export async function fetchProject(id) {
  const { data } = await getProjectById(id);
  return bodyRecord(data.body);
}

export const createProject = (payload) => API.post("/projects", payload);
export const updateProject = (id, payload) =>
  API.put(`/projects/update/${id}`, payload);
export const deleteProject = (id) => API.delete(`/projects/${id}`);
export const assignProjectMembers = (projectId, user_ids) =>
  API.post(`/projects/assign-members/${projectId}`, { user_ids });
