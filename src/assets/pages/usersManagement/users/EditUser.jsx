import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { fetchUser, updateUser } from "./usersApi";
import { listRoles } from "../roles/rolesApi";

import { getErrorMessage } from "../../../../api/responseHelpers";

const EditUser = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);

  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role_id: "",
  });

  const fetchRoles = async () => {
    try {
      const data = await listRoles();

      setRoles(data || []);
    } catch (error) {
      console.log(error);
      setRoles([]);
    }
  };

  const loadUser = async () => {
    try {
      const u = await fetchUser(id);

      if (!u) return;

      setFormData({
        name: u.name || "",
        email: u.email || "",
        role_id: u.role_id != null ? String(u.role_id) : "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  useEffect(() => {
    if (id) {
      loadUser();
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");

    try {
      await updateUser(id, {
        name: formData.name,
        email: formData.email,
        role_id: formData.role_id
          ? Number(formData.role_id)
          : null,
      });

      navigate("/users-management/users");
    } catch (error) {
      setSubmitError(getErrorMessage(error));
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm max-w-4xl mx-auto border border-gray-100">
      
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Edit User
        </h2>

        <p className="text-gray-500 mt-2">
          Update user information and role details.
        </p>
      </div>

      {/* Error */}
      {submitError ? (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-xl mb-6">
          {submitError}
        </p>
      ) : null}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-7">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            className="w-full border border-gray-200 h-[58px] px-5 rounded-2xl outline-none text-gray-700 focus:border-[#6c5ce7] focus:ring-4 focus:ring-[#ede9fe] transition"
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            className="w-full border border-gray-200 h-[58px] px-5 rounded-2xl outline-none text-gray-700 focus:border-[#6c5ce7] focus:ring-4 focus:ring-[#ede9fe] transition"
            onChange={handleChange}
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Role
          </label>

          <select
            name="role_id"
            value={formData.role_id}
            className="w-full border border-gray-200 h-[58px] px-5 rounded-2xl outline-none text-gray-700 focus:border-[#6c5ce7] focus:ring-4 focus:ring-[#ede9fe] transition"
            onChange={handleChange}
          >
            <option value="">Select Role</option>

            {roles.map((r) => (
              <option key={r.id} value={r.id}>
                {r.role_name}
              </option>
            ))}
          </select>
        </div>

        {/* Button */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white px-10 h-[55px] rounded-2xl font-semibold shadow-md transition"
          >
            Update User
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUser;