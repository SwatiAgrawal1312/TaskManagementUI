import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { deleteTask, listTasks } from "./tasksApi";
import { getErrorMessage } from "../../../api/responseHelpers";

const TaskList = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      setTasks(await listTasks());
    } catch (e) {
      setTasks([]);
      setError(getErrorMessage(e));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      load();
    } catch (e) {
      window.alert(getErrorMessage(e));
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-5">
        <h1 className="text-2xl font-bold text-gray-800">Tasks</h1>
        <button
          type="button"
          onClick={() => navigate("/tasks/add")}
          className="shrink-0 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold text-sm uppercase tracking-wide"
        >
          <FaPlus /> Add Task
        </button>
      </div>
      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-3 font-semibold">#</th>
              <th className="p-3 font-semibold">Title</th>
              <th className="p-3 font-semibold">Project</th>
              <th className="p-3 font-semibold">Assigned to</th>
              <th className="p-3 font-semibold">Priority</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Due</th>
              <th className="p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {tasks.map((t, i) => (
              <tr key={t.id} className="border-t border-gray-100">
                <td className="p-3">{i + 1}</td>
                <td className="p-3 font-medium max-w-[200px] truncate" title={t.title}>
                  {t.title}
                </td>
                <td className="p-3">{t.project_name ?? "—"}</td>
                <td className="p-3">{t.assigned_to_name ?? "—"}</td>
                <td className="p-3">{t.priority ?? "—"}</td>
                <td className="p-3">
                  <span className="rounded-full bg-indigo-100 text-indigo-800 px-2 py-1 text-xs">
                    {t.status ?? "—"}
                  </span>
                </td>
                <td className="p-3 whitespace-nowrap">
                  {t.due_date ? String(t.due_date).slice(0, 10) : "—"}
                </td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      title="Edit"
                      onClick={() => navigate(`/tasks/edit/${t.id}`)}
                      className="bg-sky-100 hover:bg-sky-200 p-2 rounded-lg text-sky-700"
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => handleDelete(t.id)}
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
      {!error && tasks.length === 0 ? (
        <p className="text-gray-500 text-sm mt-4">No tasks yet.</p>
      ) : null}
    </div>
  );
};

export default TaskList;
