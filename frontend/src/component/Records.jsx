import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Records.css";

const Records = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}users`, {
        headers: {
          "Content-Type": "application/json",
          token: localStorage.getItem("tager"),
        },
      });

      const data = await res.json();

      if (data.message === "User UnAuthorized") {
        localStorage.removeItem("tager");
        navigate("/login");
      } else {
        setUsers(data.message);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const requestActions = async (item) => {
    try {
      let reqOpt = {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      };

      let result = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}user`,
        reqOpt
      );
      let response = await result.json();

      if (response.message === "User Removed") {
        fetchUsers();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 grid grid-cols-[260px_1fr]">
      {/* ================= SIDEBAR ================= */}
      <aside className="bg-gray-900 text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold">Admin Panel</h1>

        <nav className="flex flex-col gap-4 text-gray-300 mt-6">
          <span className="text-white font-semibold">Users</span>
          <span className="hover:text-white cursor-pointer">Dashboard</span>
          <span className="hover:text-white cursor-pointer">Settings</span>
        </nav>

        <button
          onClick={() => {
            localStorage.removeItem("tager");
            navigate("/login");
          }}
          className="mt-auto bg-red-500 hover:bg-red-600 py-2 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="px-8 space-6 main">
        {/* HEADER */}
        <div className="main-header">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">User Records</h2>
            <p className="text-gray-500">Manage registered users</p>
          </div>

          <div className="total-users">
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-2xl font-bold">{users.length}</p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-800 outline-none"
          />
        </div>

        {/* USER CARDS */}
        {loading ? (
          <p className="text-center text-gray-500 pt-12 ">Loading users...</p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="user-card bg-white rounded-xl shadow p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2 userinin">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {user.name}
                    </h3>
                    <p className="text-gray-500 text-sm">{user.email}</p>
                  </div>

                  <button
                    onClick={() => requestActions(user)}
                    className="mt-6 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm"
                  >
                    Remove User
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500 col-span-full text-center">
                No users found
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Records;
