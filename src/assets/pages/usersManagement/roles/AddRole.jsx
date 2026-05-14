import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { createRole } from "./rolesApi";
import { getErrorMessage } from "../../../../api/responseHelpers";

const AddRole = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role_name: "",
    description: "",
  });

  const [features, setFeatures] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch Features
  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4001/api/roles"
      );

      console.log(response.data);

      // Your API response
      const roles = response?.data?.body || [];

      // Collect all features
      const allFeatures = roles.flatMap(
        (role) => role.features || []
      );

      // Remove duplicate features
      const uniqueFeatures = allFeatures.filter(
        (feature, index, self) =>
          index ===
          self.findIndex(
            (f) => f.feature_id === feature.feature_id
          )
      );

      // Format for UI
      const formattedFeatures = uniqueFeatures.map((item) => ({
        feature_id: item.feature_id,
        feature_name: item.feature_name,
        permissions: {
          can_view: false,
          can_create: false,
          can_update: false,
          can_delete: false,
        },
      }));

      setFeatures(formattedFeatures);

    } catch (err) {
      console.error("Error fetching features", err);
    }
  };

  // Handle Form Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Permission Checkbox
  const handlePermissionChange = (index, permission) => {
    const updatedFeatures = [...features];

    updatedFeatures[index].permissions[permission] =
      !updatedFeatures[index].permissions[permission];

    setFeatures(updatedFeatures);
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const payload = {
        role_name: form.role_name.trim(),
        description: form.description.trim(),
        featuresArray: features,
      };

      console.log("Payload:", payload);

      await createRole(payload);

      navigate("/users-management/roles");

    } catch (err) {
      setError(getErrorMessage(err));

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-[#f5f7fb] min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Add Role
            </h1>

            <p className="text-gray-500 mt-1">
              Create role and assign permissions.
            </p>
          </div>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() =>
                navigate("/users-management/roles")
              }
              className="px-5 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              form="addRoleForm"
              disabled={loading}
              className="px-5 py-2 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white rounded-lg"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

          </div>
        </div>

        {/* Error */}
        {error ? (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        ) : null}

        {/* Form */}
        <form
          id="addRoleForm"
          onSubmit={handleSubmit}
        >

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

            <input
              type="text"
              name="role_name"
              placeholder="Role Name"
              value={form.role_name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#6c5ce7]"
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#6c5ce7]"
            />

          </div>

          {/* Permission Table */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden">

            <div className="p-5 border-b bg-gray-50">

              <h2 className="text-2xl font-semibold text-gray-800">
                Select Feature Permissions
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Define access for each module.
              </p>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left border-collapse">

                <thead className="bg-gray-100 text-gray-700">

                  <tr>
                    <th className="p-4">
                      Feature
                    </th>

                    <th className="p-4 text-center">
                      View
                    </th>

                    <th className="p-4 text-center">
                      Create
                    </th>

                    <th className="p-4 text-center">
                      Update
                    </th>

                    <th className="p-4 text-center">
                      Delete
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {features.length > 0 ? (

                    features.map((feature, index) => (

                      <tr
                        key={feature.feature_id}
                        className="border-t hover:bg-gray-50"
                      >

                        <td className="p-4 font-medium text-gray-700 capitalize">
                          {feature.feature_name}
                        </td>

                        <td className="p-4 text-center">
                          <input
                            type="checkbox"
                            checked={
                              feature.permissions.can_view
                            }
                            onChange={() =>
                              handlePermissionChange(
                                index,
                                "can_view"
                              )
                            }
                          />
                        </td>

                        <td className="p-4 text-center">
                          <input
                            type="checkbox"
                            checked={
                              feature.permissions.can_create
                            }
                            onChange={() =>
                              handlePermissionChange(
                                index,
                                "can_create"
                              )
                            }
                          />
                        </td>

                        <td className="p-4 text-center">
                          <input
                            type="checkbox"
                            checked={
                              feature.permissions.can_update
                            }
                            onChange={() =>
                              handlePermissionChange(
                                index,
                                "can_update"
                              )
                            }
                          />
                        </td>

                        <td className="p-4 text-center">
                          <input
                            type="checkbox"
                            checked={
                              feature.permissions.can_delete
                            }
                            onChange={() =>
                              handlePermissionChange(
                                index,
                                "can_delete"
                              )
                            }
                          />
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-6 text-gray-400"
                      >
                        No features found
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};

export default AddRole;