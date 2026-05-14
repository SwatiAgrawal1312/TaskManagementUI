import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTask, updateTask } from "./tasksApi";
import { listProjects } from "../projects/projectsApi";
import { listUsers } from "../usersManagement/users/usersApi";
import { TASK_PRIORITIES, TASK_STATUSES } from "../shared/appConstants";
import { getErrorMessage } from "../../../api/responseHelpers";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    project_id: "",
    assigned_to: "",
    title: "",
    description: "",
    priority: TASK_PRIORITIES[1],
    status: TASK_STATUSES[0],
    due_date: "",
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [p, u] = await Promise.all([listProjects(), listUsers()]);
        if (!cancelled) {
          setProjects(p);
          setUsers(u);
        }
      } catch {
        if (!cancelled) {
          setProjects([]);
          setUsers([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const t = await fetchTask(id);
        if (cancelled || !t) return;
        setForm({
          project_id: t.project_id != null ? String(t.project_id) : "",
          assigned_to: t.assigned_to != null ? String(t.assigned_to) : "",
          title: t.title || "",
          description: t.description || "",
          priority: t.priority || TASK_PRIORITIES[1],
          status: t.status || TASK_STATUSES[0],
          due_date: t.due_date ? String(t.due_date).slice(0, 10) : "",
        });
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await updateTask(id, {
        project_id: Number(form.project_id),
        assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
        title: form.title.trim(),
        description: form.description?.trim() || null,
        priority: form.priority,
        status: form.status,
        due_date: form.due_date || null,
      });
      navigate("/tasks");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm max-w-2xl mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Edit Task</h2>
      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Project</label>
          <select
            name="project_id"
            required
            value={form.project_id}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          >
            <option value="">Select project</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Assign to</label>
          <select
            name="assigned_to"
            value={form.assigned_to}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          >
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
        <input
          name="title"
          required
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="sm:col-span-2 border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
        />
        <textarea
          name="description"
          placeholder="Description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          className="sm:col-span-2 border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
        />
        <div>
          <label className="block text-sm text-gray-600 mb-1">Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          >
            {TASK_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          >
            {TASK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Due date</label>
          <input
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          />
        </div>
        <button
          type="submit"
          className="sm:col-span-2 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white p-3 rounded-xl font-semibold"
        >
          Save Task
        </button>
      </form>
    </div>
  );
};

export default EditTask;
