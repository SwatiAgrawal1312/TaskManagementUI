import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  assignProjectMembers,
  fetchProject,
  updateProject,
} from "./projectsApi";
import { listUsers } from "../usersManagement/users/usersApi";
import { PROJECT_STATUSES } from "../shared/appConstants";
import { getErrorMessage } from "../../../api/responseHelpers";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: "",
    status: PROJECT_STATUSES[0],
  });
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [error, setError] = useState("");
  const [memberMsg, setMemberMsg] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const u = await listUsers();
        if (!cancelled) setUsers(u);
      } catch {
        if (!cancelled) setUsers([]);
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
        const p = await fetchProject(id);
        if (cancelled || !p) return;
        setForm({
          name: p.name || "",
          description: p.description || "",
          start_date: p.start_date ? String(p.start_date).slice(0, 10) : "",
          end_date: p.end_date ? String(p.end_date).slice(0, 10) : "",
          status: p.status || PROJECT_STATUSES[0],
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

  const toggleMember = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId)
        ? prev.filter((x) => x !== userId)
        : [...prev, userId]
    );
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await updateProject(id, {
        name: form.name.trim(),
        description: form.description?.trim() || null,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
        status: form.status,
      });
      navigate("/projects");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleAssignMembers = async () => {
    setMemberMsg("");
    if (selectedMembers.length === 0) {
      setMemberMsg("Select at least one user.");
      return;
    }
    try {
      await assignProjectMembers(id, selectedMembers);
      setMemberMsg("Members assigned.");
      setSelectedMembers([]);
    } catch (err) {
      setMemberMsg(getErrorMessage(err));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm max-w-2xl mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Edit Project</h2>
      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}

      <form onSubmit={handleSaveProject} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <input
          name="name"
          required
          placeholder="Project name"
          value={form.name}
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
          <label className="block text-sm text-gray-600 mb-1">Start date</label>
          <input
            type="date"
            name="start_date"
            value={form.start_date}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600 mb-1">End date</label>
          <input
            type="date"
            name="end_date"
            value={form.end_date}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          >
            {PROJECT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="sm:col-span-2 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white p-3 rounded-xl font-semibold"
        >
          Save Project
        </button>
      </form>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold mb-2">Assign team members</h3>
        <p className="text-sm text-gray-500 mb-3">
          Select users and assign them to this project (duplicates are ignored on the server).
        </p>
        <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-xl p-3 space-y-2 mb-3">
          {users.map((u) => (
            <label
              key={u.id}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedMembers.includes(u.id)}
                onChange={() => toggleMember(u.id)}
              />
              <span>
                {u.name} <span className="text-gray-400">({u.email})</span>
              </span>
            </label>
          ))}
        </div>
        <button
          type="button"
          onClick={handleAssignMembers}
          className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-semibold"
        >
          Assign selected members
        </button>
        {memberMsg ? (
          <p className="text-sm mt-2 text-gray-700">{memberMsg}</p>
        ) : null}
      </div>
    </div>
  );
};

export default EditProject;
