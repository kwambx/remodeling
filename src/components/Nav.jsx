import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserCircle, X } from "lucide-react";   // ✅ import X icon
import EmployeeRegister from "./EmployeeRegister";

function Nav({ onRegister }) {
  const [employees, setEmployees] = useState([]);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);   // ✅ new state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/team/");
        if (res.ok) {
          const data = await res.json();
          setEmployees(data);
        }
      } catch (err) {
        console.error("Error fetching team:", err);
      }
    };
    fetchEmployees();
  }, []);

  const handleRegister = (newUser) => {
    const updatedEmployees = [...employees, newUser];
    setEmployees(updatedEmployees);
    setShowRegister(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("token", data.access);
        navigate("/dashboard");
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("Login failed");
    }
  };


  return (
    <div className="m-auto flex flex-col">
      <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
        <div className="flex flex-wrap justify-evenly items-center p-4 gap-4">
          <h1 className="text-2xl font-bold text-teal-700">Fixer</h1>

          {/* ✅ Search bar */}
          <div className="relative flex-1 max-w-xs">
            <input
              type="text"
              placeholder="Search team by role or department..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(true);   // show dropdown when typing
              }}
              className="border rounded-lg px-4 py-2 w-full"
            />

            {searchTerm && showDropdown && employees.length > 0 && (
              <div className="absolute top-full left-0 w-80 bg-white shadow-lg rounded mt-2 max-h-64 overflow-y-auto z-50">
                {/* ✅ Close icon */}
                <div className="flex justify-end p-2">
                  <button onClick={() => setShowDropdown(false)}>
                    <X size={20} className="text-gray-500 hover:text-black" />
                  </button>
                </div>

                {employees
                  .filter((emp) => {
                    const term = searchTerm.toLowerCase();
                    const role = emp.position ? emp.position.toLowerCase() : "";
                    const dept = emp.department ? emp.department.toLowerCase() : "";
                    return role.includes(term) || dept.includes(term);
                  })
                  .map((emp, idx) => (
                    <div
                      key={idx}
                      className="p-2 border-b hover:bg-gray-100 cursor-pointer"
                    >
                      <p className="font-semibold">{emp.username || emp.email}</p>
                      <p className="text-sm text-gray-600">
                        {emp.position} — {emp.department}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <nav className="space-x-6 flex items-center">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/service">Services</Link>
            <Link to="/contact">Contact</Link>
            <Link
              to="/Userregister"
              className="bg-black text-white px-4 py-2 rounded"
            >
              Register User
            </Link>
            <button
              onClick={() => setShowRegister(true)}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Register Employee
            </button>
            {showRegister && (
              <EmployeeRegister
                onClose={() => setShowRegister(false)}
                onRegister={handleRegister}
              />
            )}

            {/* ✅ Admin login icon */}
            <button onClick={() => setShowLogin(!showLogin)}>
              <UserCircle size={28} />
            </button>
          </nav>
        </div>

        {/* ✅ Login popup for admin */}
        {showLogin && (
          <div className="absolute right-4 top-16 bg-white text-black p-4 rounded shadow-md w-64">
            <h3 className="font-semibold mb-2">Admin Login</h3>
            <form onSubmit={handleLogin} className="space-y-2">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
                className="w-full border rounded p-2"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded p-2"
                required
              />
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-2 rounded"
              >
                Login
              </button>
            </form>
          </div>
        )}
      </header>
    </div>
  );
}

export default Nav;
