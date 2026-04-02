import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ user }) {
  const [stats, setStats] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");
  const navigate = useNavigate();

const handleDeleteEmployee = async (id) => {
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/employees/${id}/delete/`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      setStats((prevStats) => ({
        ...prevStats,
        employees: prevStats.employees.filter((e) => e.id !== id),
        employees_count: prevStats.employees_count - 1,
      }));
    } else {
      console.error("Failed to delete employee");
    }
  } catch (err) {
    console.error("Error deleting employee:", err);
  }
};





  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/dashboard/", {
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          setStats(data);
        } else {
          console.error("Failed to fetch dashboard data");
        }
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };



  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-teal-100 text-black p-6 shadow-lg md:min-h-screen">
        <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
          Admin Panel
        </h2>
        <nav className="space-y-4 flex flex-wrap md:block justify-around md:justify-start">
          <button
            onClick={() => setActiveSection("overview")}
            className={`block w-full text-left ${
              activeSection === "overview" ? "font-bold" : ""
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveSection("employees")}
            className={`block w-full text-left ${
              activeSection === "employees" ? "font-bold" : ""
            }`}
          >
            Employees
          </button>
          <button
            onClick={() => setActiveSection("users")}
            className={`block w-full text-left ${
              activeSection === "users" ? "font-bold" : ""
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveSection("messages")}
            className={`block w-full text-left ${
              activeSection === "messages" ? "font-bold" : ""
            }`}
          >
            Messages
          </button>
          <button
            onClick={handleLogout}
            className="block w-full text-left text-black mt-6"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex justify-center py-6 px-4">
        <div className="w-full max-w-6xl bg-gray-200 shadow-xl rounded-lg p-6">
          <h2 className="text-3xl font-bold mb-6 text-black text-center">
            Welcome back, {user?.username || "Admin"}!
          </h2>

          {!stats ? (
            <p className="text-gray-500 text-center">
              Loading dashboard data...
            </p>
          ) : (
            <>
              {/* Overview */}
              {activeSection === "overview" && (
                <div className="bg-teal-100 shadow-md rounded-lg p-6 mx-auto max-w-3xl">
                  <h3 className="text-xl font-semibold mb-6 text-center text-black">
                    Dashboard Overview
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white shadow rounded-lg p-6 text-center">
                      <h4 className="text-gray-500 text-sm">Total Employees</h4>
                      <p className="text-2xl font-bold text-black">
                        {stats.employees_count}
                      </p>
                    </div>
                    <div className="bg-white shadow rounded-lg p-6 text-center">
                      <h4 className="text-gray-800 text-sm">Total Users</h4>
                      <p className="text-2xl font-bold text-black">
                        {stats.users_count}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Employees */}
              {activeSection === "employees" && (
                <div className="bg-gray-50 shadow-md rounded-lg p-6 mx-auto">
                  <h3 className="text-xl font-semibold mb-4 text-center text-black">
                    Employees
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-300 rounded-lg bg-white text-sm md:text-base">
                      <thead className="bg-teal-100">
                        <tr>
                          <th className="px-4 py-2 border">Name</th>
                          <th className="px-4 py-2 border">Email</th>
                          <th className="px-4 py-2 border">Department</th>
                          <th className="px-4 py-2 border">Position</th>
                          <th className="px-4 py-2 border">Selected</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.employees.map((e) => (
                          <tr key={e.id} className="hover:bg-gray-100">
                            <td className="px-4 py-2 border">{e.username}</td>
                            <td className="px-4 py-2 border">{e.email}</td>
                            <td className="px-4 py-2 border">{e.department}</td>
                            <td className="px-4 py-2 border">{e.position}</td>
                            <td className="px-4 py-2 border">
                              {e.is_selected ? "Yes " : "No "}
                            </td>
                            <button
                              onClick={() => handleDeleteEmployee(e.id)}
                              className="bg-red-400 text-white px-3 py-1 rounded"
                            >
                              Delete
                            </button>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Users */}
              {activeSection === "users" && (
                <div className="bg-gray-50 shadow-md rounded-lg p-6 mx-auto">
                  <h3 className="text-xl font-semibold mb-4 text-center text-black">
                    Users
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-300 rounded-lg bg-white text-sm md:text-base">
                      <thead className="bg-teal-100">
                        <tr>
                          <th className="px-4 py-2 border">Username</th>
                          <th className="px-4 py-2 border">Email</th>
                          <th className="px-4 py-2 border">Payment Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.users.map((u) => (
                          <tr key={u.id} className="hover:bg-gray-100">
                            <td className="px-4 py-2 border">{u.username}</td>
                            <td className="px-4 py-2 border">{u.email}</td>
                            <td className="px-4 py-2 border">
                              {u.is_paid ? "Paid " : "Not Paid "}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Messages */}
              {activeSection === "messages" && (
                <div className="bg-gray-50 shadow-md rounded-lg p-6 mx-auto">
                  <h3 className="text-xl font-semibold mb-4 text-center text-black">
                    Contact Messages
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-300 rounded-lg bg-white text-sm md:text-base">
                      <thead className="bg-teal-100">
                        <tr>
                          <th className="px-4 py-2 border">Name</th>
                          <th className="px-4 py-2 border">Message</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.contact_messages.map((m) => (
                          <tr key={m.id} className="hover:bg-gray-100">
                            <td className="px-4 py-2 border">{m.name}</td>
                            <td className="px-4 py-2 border">{m.message}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
