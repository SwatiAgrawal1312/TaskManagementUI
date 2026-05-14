import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {FaEdit,FaTrash,FaPlus,FaSearch,FaAngleDoubleLeft,FaAngleDoubleRight,FaAngleLeft,FaAngleRight,} from "react-icons/fa";
import { deleteUser, listUsers, updateUserStatus } from "./usersApi";

const pageSizeOptions = [5, 10, 25, 50];

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      setUsers(await listUsers());
    } catch (error) {
      console.log(error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search, pageSize]);

  const handleDelete = async (id) => {
    try {
      if (window.confirm("Delete user?")) {
        await deleteUser(id);
        fetchUsers();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((user) => {
      const hay = [
        user.name,
        user.email,
        user.mobile,
        user.role_name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [users, search]);

  const total = filteredUsers.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = filteredUsers.slice(start, start + pageSize);

  const setActive = async (user, next) => {
    const prev = users;
    setUsers((list) =>
      list.map((u) =>
        u.id === user.id ? { ...u, is_active: next } : u
      )
    );
    try {
      await updateUserStatus(user.id, { is_active: next });
    } catch (e) {
      setUsers(prev);
      console.log(e);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-5">
        <div className="relative w-full sm:max-w-xl">
          <FaSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-[#6c5ce7] focus:ring-1 focus:ring-[#6c5ce7]"
          />
        </div>

        <button
          type="button"
          onClick={() => navigate("/users-management/users/add")}
          className="shrink-0 bg-[#6c5ce7] hover:bg-[#5b4cdb] text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold tracking-wide uppercase text-sm"
        >
          <FaPlus /> Add User
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-gray-50 text-gray-700 text-sm">
            <tr>
              <th className="p-4 font-semibold">Sr.No</th>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Email</th>
             
              <th className="p-4 font-semibold">Role Name</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
            {pageRows.map((user, index) => {
              const on =
                user.is_active === true ||
                user.is_active === 1 ||
                user.is_active === "1";
              return (
                <tr key={user.id} className="border-t border-gray-100">
                  <td className="p-4">{start + index + 1}</td>
                  <td className="p-4">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  
                  <td className="p-4">{user.role_name ?? "—"}</td>
                  <td className="p-4">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      onClick={() => setActive(user, !on)}
                      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                        on ? "bg-pink-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          on ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        title="Edit"
                        onClick={() =>
                          navigate(`/users-management/users/edit/${user.id}`)
                        }
                        className="bg-sky-100 hover:bg-sky-200 p-2 rounded-lg text-sky-700"
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        title="Delete"
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-100 hover:bg-red-200 p-2 rounded-lg text-red-600"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span>Items per page:</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="border border-gray-200 rounded-lg px-2 py-1 outline-none"
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>
            {total === 0 ? "0 – 0" : `${start + 1} – ${start + pageRows.length}`}{" "}
            of {total}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage(1)}
              className="p-2 rounded-lg border border-gray-200 disabled:opacity-40"
              aria-label="First page"
            >
              <FaAngleDoubleLeft />
            </button>
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-2 rounded-lg border border-gray-200 disabled:opacity-40"
              aria-label="Previous page"
            >
              <FaAngleLeft />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 rounded-lg border border-gray-200 disabled:opacity-40"
              aria-label="Next page"
            >
              <FaAngleRight />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(totalPages)}
              className="p-2 rounded-lg border border-gray-200 disabled:opacity-40"
              aria-label="Last page"
            >
              <FaAngleDoubleRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserList;
