import { FaBars, FaBell } from "react-icons/fa";
import { useLocation, matchPath } from "react-router-dom";

const PROFILE_IMAGE =
  "PASTE_YOUR_GOOGLE_IMAGE_URL_HERE";

const titleForPath = (pathname) => {
  if (matchPath("/users-management/users/add", pathname))
    return "Add User";

  if (matchPath("/users-management/users/edit/:id", pathname))
    return "Edit User";

  if (matchPath({ path: "/users-management/users", end: true }, pathname))
    return "Users";

  if (matchPath("/users-management/roles/add", pathname))
    return "Add Role";

  if (matchPath("/users-management/roles/edit/:id", pathname))
    return "Edit Role";

  if (matchPath({ path: "/users-management/roles", end: true }, pathname))
    return "Roles";

  if (matchPath("/projects/add", pathname))
    return "Add Project";

  if (matchPath("/projects/edit/:id", pathname))
    return "Edit Project";

  if (matchPath({ path: "/projects", end: true }, pathname))
    return "Projects";

  if (matchPath("/tasks/add", pathname))
    return "Add Task";

  if (matchPath("/tasks/edit/:id", pathname))
    return "Edit Task";

  if (matchPath({ path: "/tasks", end: true }, pathname))
    return "Tasks";

  if (matchPath("/dashboard", pathname))
    return "Dashboard";

  return "Dashboard";
};

const Navbar = () => {
  const { pathname } = useLocation();

  const title = titleForPath(pathname);

  return (
    <div className="bg-white h-[70px] rounded-xl shadow-sm border border-gray-100 flex items-center justify-between px-5">
      <div className="flex items-center gap-4">
        <button className="text-gray-600">
          <FaBars className="text-lg" />
        </button>

        <h2 className="text-2xl font-semibold text-gray-800">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-500 relative">
          <FaBell className="text-lg" />
        </button>

        <img
          src="https://img.magnific.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

export default Navbar;