import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { deleteRole, listRoles } from "./rolesApi";
import { getErrorMessage } from "../../../../api/responseHelpers";

const RolesList = () => {
  const [roles, setRoles] = useState([]);
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  const fetchRoles = async () => {
    setLoadError("");
    try {
      setRoles(await listRoles());
    } catch (error) {
      setRoles([]);
      setLoadError(getErrorMessage(error));
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this role?")) return;
    try {
      await deleteRole(id);
      fetchRoles();
    } catch (error) {
      window.alert(getErrorMessage(error));
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-5">
        <h2 className="text-2xl font-bold text-gray-800">Roles</h2>

        <button
          type="button"
          onClick={() => navigate("/users-management/roles/add")}
          className="bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white px-5 py-3 rounded-xl flex gap-2 items-center justify-center font-semibold uppercase text-sm tracking-wide shrink-0"
        >
          <FaPlus /> Add Role
        </button>
      </div>

      {loadError ? (
        <p className="text-sm text-red-600 mb-4">{loadError}</p>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[560px] text-left">
          <thead className="bg-gray-50 text-gray-700 text-sm">
            <tr>
              <th className="p-4 font-semibold">Sr.No</th>
              <th className="p-4 font-semibold">Role Name</th>
              <th className="p-4 font-semibold">Description</th>
              <th className="p-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {roles.map((role, index) => (
              <tr key={role.id} className="border-t border-gray-100">
                <td className="p-4">{index + 1}</td>
                <td className="p-4">{role.role_name}</td>
                <td className="p-4">{role.description ?? "—"}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      title="Edit"
                      onClick={() =>
                        navigate(`/users-management/roles/edit/${role.id}`)
                      }
                      className="bg-sky-100 hover:bg-sky-200 p-2 rounded-lg text-sky-700"
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      title="Delete"
                      onClick={() => handleDelete(role.id)}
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
    </div>
  );
};

export default RolesList;
