import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../assets/pages/auth/Login";
import Signup from "../assets/pages/auth/signup";

import MainLayout from "../components/layout/MainLayout";

import Dashboard from "../assets/pages/dashboard/Dashboard";

import ProjectList from "../assets/pages/projects/ProjectList";
import AddProject from "../assets/pages/projects/AddProject";
import EditProject from "../assets/pages/projects/EditProject";

import TaskList from "../assets/pages/tasks/TaskList";
import AddTask from "../assets/pages/tasks/AddTask";
import EditTask from "../assets/pages/tasks/EditTask";

import UserManagementLayout from "../assets/pages/usersManagement/UserManagementLayout";

import UsersList from "../assets/pages/usersManagement/users/UserList";
import AddUser from "../assets/pages/usersManagement/users/AddUser";
import EditUser from "../assets/pages/usersManagement/users/EditUser";

import RolesList from "../assets/pages/usersManagement/roles/RolesList";
import AddRole from "../assets/pages/usersManagement/roles/AddRole";
import EditRole from "../assets/pages/usersManagement/roles/EditRole";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Main Layout Routes */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/projects" element={<ProjectList />} />
        <Route path="/projects/add" element={<AddProject />} />
        <Route path="/projects/edit/:id" element={<EditProject />} />

        <Route path="/tasks" element={<TaskList />} />
        <Route path="/tasks/add" element={<AddTask />} />
        <Route path="/tasks/edit/:id" element={<EditTask />} />

        {/* Users Management */}
        <Route
          path="/users-management"
          element={<UserManagementLayout />}
        >
          <Route index element={<Navigate to="users" replace />} />
          {/* Users */}
          <Route path="users" element={<UsersList />} />
          <Route path="users/add" element={<AddUser />} />
          <Route path="users/edit/:id" element={<EditUser />} />

          {/* Roles */}
          <Route path="roles" element={<RolesList />} />
          <Route path="roles/add" element={<AddRole />} />
          <Route path="roles/edit/:id" element={<EditRole />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;