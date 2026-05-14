import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProject } from "./projectsApi";
import { PROJECT_STATUSES } from "../shared/appConstants";
import { getErrorMessage } from "../../../api/responseHelpers";

const AddProject = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: "",
    status: PROJECT_STATUSES[0],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createProject({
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

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm max-w-2xl mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Add Project</h2>
      {error ? <p className="text-sm text-red-600 mb-4">{error}</p> : null}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          Create Project
        </button>
      </form>
    </div>
  );
};

export default AddProject;
