import { FaHome, FaProjectDiagram, FaTasks, FaUsers } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${
    isActive
      ? "bg-white text-purple-700 shadow-sm"
      : "text-white/95 hover:bg-white/15"
  }`;

const Sidebar = () => {
  return (
    <div className="w-[260px] min-h-screen bg-gradient-to-b from-[#7c6fd6] to-[#5b4cc9] text-white p-5 shrink-0">
      <div className="mb-10 flex items-start gap-3">
        <div className="h-10 w-10 shrink-0 rounded-lg bg-white/20 border border-white/30" />
        <div>
          <p className="text-base font-bold leading-snug">
            Task and Team Management
          </p>
        </div>
      </div>

      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/users-management/users" className={linkClass}>
          <FaUsers /> Users Management
        </NavLink>

        <NavLink to="/projects" className={linkClass}>
          <FaProjectDiagram /> Projects
        </NavLink>

        <NavLink to="/tasks" className={linkClass}>
          <FaTasks /> Tasks
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
