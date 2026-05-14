import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "./usersApi";
import { listRoles } from "../roles/rolesApi";
import { getErrorMessage } from "../../../../api/responseHelpers";

const AddUser = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
   
    password: "",
    role_id: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        setRoles(await listRoles());
      } catch (e) {
        console.log(e);
        setRoles([]);
      }
    };
    load();
  }, []);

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
      await createUser({
        ...formData,
        role_id: formData.role_id ? Number(formData.role_id) : null,
      });
      navigate("/users-management/users");
    } catch (error) {
      setSubmitError(getErrorMessage(error));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm max-w-3xl mx-auto border border-gray-100">
      <h2 className="text-2xl font-bold mb-6">Add User</h2>
      {submitError ? (
        <p className="text-sm text-red-600 mb-4">{submitError}</p>
      ) : null}

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          className="border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          className="border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          className="border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7]"
          onChange={handleChange}
        />

        <select
          name="role_id"
          value={formData.role_id}
          className="border border-gray-200 p-3 rounded-xl outline-none focus:border-[#6c5ce7] col-span-2 sm:col-span-1"
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.role_name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white p-3 rounded-xl col-span-2 font-semibold"
        >
          Create User
        </button>
      </form>
    </div>
  );
};

export default AddUser;
