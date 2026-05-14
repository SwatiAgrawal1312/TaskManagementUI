import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { deleteProject, listProjects } from "./projectsApi";
import { getErrorMessage } from "../../../api/responseHelpers";

const ProjectList = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      setProjects(await listProjects());
    } catch (e) {
      setProjects([]);
      setError(getErrorMessage(e));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await deleteProject(id);
      load();
    } catch (e) {
      window.alert(getErrorMessage(e));
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-5">
        <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
        <button
          type="button"
          onClick={() => navigate("/projects/add")}
          className="shrink-0 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold text-sm uppercase tracking-wide"
        >
          <FaPlus /> Add Project
        </button>
      </div>
      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-3 font-semibold">#</th>
              <th className="p-3 font-semibold">Name</th>
              <th className="p-3 font-semibold">Description</th>
              <th className="p-3 font-semibold">Start</th>
              <th className="p-3 font-semibold">End</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Created by</th>
              <th className="p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {projects.map((p, i) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="p-3">{i + 1}</td>
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3 max-w-xs truncate" title={p.description}>
                  {p.description ?? "—"}
                </td>
                <td className="p-3 whitespace-nowrap">
                  {p.start_date
                    ? String(p.start_date).slice(0, 10)
                    : "—"}
                </td>
                <td className="p-3 whitespace-nowrap">
                  {p.end_date ? String(p.end_date).slice(0, 10) : "—"}
                </td>
                <td className="p-3">
                  <span className="rounded-full bg-violet-100 text-violet-800 px-2 py-1 text-xs">
                    {p.status ?? "—"}
                  </span>
                </td>
                <td className="p-3">{p.created_by_name ?? "—"}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => navigate(`/projects/edit/${p.id}`)}
                      className="bg-sky-100 hover:bg-sky-200 p-2 rounded-lg text-sky-700"
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-100 hover:bg-red-200 p-2 rounded-lg text-red-600"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!error && projects.length === 0 ? (
        <p className="text-gray-500 text-sm mt-4">No projects yet.</p>
      ) : null}
    </div>
  );
};

export default ProjectList;