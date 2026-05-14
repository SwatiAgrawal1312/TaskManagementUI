import { NavLink, Outlet } from "react-router-dom";

const UserManagementLayout = () => {
  const tabClass = ({ isActive }) =>
    `px-6 py-2.5 rounded-xl font-semibold transition-all border ${
      isActive
        ? "bg-[#6c5ce7] text-white border-[#6c5ce7] shadow-sm"
        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
    }`;

  return (
    <div className="bg-[#f4f5ff] min-h-[calc(100vh-120px)] p-5 rounded-2xl">
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 mb-5 inline-flex gap-2">
      <NavLink
        to="/users-management/users"
        className={tabClass}
        isActive={(_, loc) =>
          loc.pathname.startsWith("/users-management/users")
        }
      >
        Users
      </NavLink>

        <NavLink
          to="/users-management/roles"
          className={tabClass}
          isActive={(_, loc) =>
            loc.pathname.startsWith("/users-management/roles")
          }
        >
          Roles
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
};

export default UserManagementLayout;
