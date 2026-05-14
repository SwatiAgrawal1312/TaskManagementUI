import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchRole, updateRole } from "./rolesApi";
import { getErrorMessage } from "../../../../api/responseHelpers";

const EditRole = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ role_name: "", description: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await fetchRole(id);
        if (cancelled || !r) return;
        setForm({
          role_name: r.role_name || "",
          description: r.description || "",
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
      await updateRole(id, {
        role_name: form.role_name.trim(),
        description: form.description?.trim() || null,
      });
      navigate("/users-management/roles");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm max-w-xl mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Edit Role</h2>
      {error ? (
        <p className="text-sm text-red-600 mb-4">{error}</p>
      ) : null}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="role_name"
          required
          placeholder="Role name"
          value={form.role_name}
          onChange={handleChange}
          className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
        />
        <textarea
          name="description"
          placeholder="Description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
        />
        <button
          type="submit"
          className="w-full bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white p-3 rounded-xl font-semibold"
        >
          Update Role
        </button>
      </form>
    </div>
  );
};

export default EditRole;
