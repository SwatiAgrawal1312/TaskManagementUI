import { useEffect, useState } from "react";
import { listUsers } from "../usersManagement/users/usersApi";
import { listProjects } from "../projects/projectsApi";
import { listTasks } from "../tasks/tasksApi";
import { getErrorMessage } from "../../../api/responseHelpers";

function completedTask(t) {
  const s = String(t.status || "").toLowerCase();
  return s === "done" || s === "completed" || s === "closed";
}

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    users: 0,
    projects: 0,
    tasks: 0,
    completed: 0,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError("");
      try {
        const [users, projects, tasks] = await Promise.all([
          listUsers(),
          listProjects(),
          listTasks(),
        ]);
        if (cancelled) return;
        const completed = tasks.filter(completedTask).length;
        setStats({
          users: users.length,
          projects: projects.length,
          tasks: tasks.length,
          completed,
        });
      } catch (e) {
        if (!cancelled) {
          setError(getErrorMessage(e));
          setStats({
            users: 0,
            projects: 0,
            tasks: 0,
            completed: 0,
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const cards = [
    { label: "Total Users", value: stats.users, tone: "text-violet-700" },
    { label: "Projects", value: stats.projects, tone: "text-indigo-700" },
    { label: "Tasks", value: stats.tasks, tone: "text-sky-700" },
    {
      label: "Completed tasks",
      value: stats.completed,
      tone: "text-emerald-700",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 text-gray-900">Dashboard</h1>
      <p className="text-gray-500 mb-6">
        Live counts from users, projects, and tasks APIs.
      </p>
      {error ? (
        <p className="text-sm text-red-600 mb-4">{error}</p>
      ) : null}
      {loading ? (
        <p className="text-gray-600">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => (
            <div
              key={c.label}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h2 className="text-gray-500 text-sm font-medium">{c.label}</h2>
              <p className={`text-3xl font-bold mt-2 ${c.tone}`}>{c.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
