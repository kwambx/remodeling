import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserCircle, X } from "lucide-react";
import EmployeeRegister from "./EmployeeRegister";
import UserLogin from "./UserLogin";
import EmployeeLogin from "./EmployeeLogin";
import fbg from "../assets/fbg.png"; // ✅ import your logo

function Nav({ onRegister }) {
  const [employees, setEmployees] = useState([]);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showEmployeeLogin, setShowEmployeeLogin] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isEmployeeLoggedIn, setIsEmployeeLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsLoggedIn(true);
    }
    if (localStorage.getItem("employeeToken")) {
      setIsEmployeeLoggedIn(true);
    }
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", "admin");
        setIsLoggedIn(true);
        setShowAdminLogin(false);
        navigate("/dashboard");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      setError("Login failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  const handleEmployeeLogout = () => {
    localStorage.removeItem("employeeToken");
    setIsEmployeeLoggedIn(false);
    navigate("/");
  };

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

  return (
    <div className="m-auto flex flex-col">
      <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
        <div className="flex flex-wrap justify-evenly items-center p-4 gap-4">
          {/* ✅ Logo */}
          <img src={fbg} alt=" Logo" className="h-20 w-40 bg-teal-100" />

          {/* ✅ User toggle */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Log Out
            </button>
          ) : (
            <button
              onClick={() => navigate("/userregister")}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Register User
            </button>
          )}

          {/* ✅ Employee toggle */}
          {isEmployeeLoggedIn ? (
            <button
              onClick={handleEmployeeLogout}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Log Out
            </button>
          ) : (
            <button
              onClick={() => setShowRegister(true)}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Register Employee
            </button>
          )}

          {showRegister && (
            <EmployeeRegister
              onClose={() => setShowRegister(false)}
              onRegister={handleRegister}
            />
          )}

          {/* ✅ Search bar */}
          <div className="relative flex-1 max-w-xs">
            <input
              type="text"
              placeholder="Search team by role or department..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(true);
              }}
              className="border rounded-lg px-4 py-2 w-full"
            />
            {searchTerm && showDropdown && employees.length > 0 && (
              <div className="absolute top-full left-0 w-80 bg-white shadow-lg rounded mt-2 max-h-64 overflow-y-auto z-50">
                <div className="flex justify-end p-2">
                  <button onClick={() => setShowDropdown(false)}>
                    <X size={20} className="text-gray-500 hover:text-black" />
                  </button>
                </div>
                {employees
                  .filter((emp) => {
                    const term = searchTerm.toLowerCase();
                    const role = emp.position ? emp.position.toLowerCase() : "";
                    const dept = emp.department
                      ? emp.department.toLowerCase()
                      : "";
                    return role.includes(term) || dept.includes(term);
                  })
                  .map((emp, idx) => (
                    <div
                      key={idx}
                      className="p-2 border-b hover:bg-gray-100 cursor-pointer"
                    >
                      <p className="font-semibold">
                        {emp.username || emp.email}
                      </p>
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

            {/* Admin login icon */}
            {/* Admin login icon */}
            <button onClick={() => setShowAdminLogin(!showAdminLogin)}>
              <UserCircle size={28} />
            </button>

            {/* ✅ Admin login popup */}
            {showAdminLogin && (
              <div className="absolute right-4 top-16 bg-white text-black p-4 rounded shadow-md w-64">
                <h3 className="font-semibold mb-2">Admin Login</h3>
                <form onSubmit={handleAdminLogin} className="space-y-2">
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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

            {/* ✅ User login popup */}
            {showUserLogin && <UserLogin onLogin={() => setIsLoggedIn(true)} />}
          </nav>
        </div>

        {/* ✅ User login popup */}
        {showLogin && <UserLogin onLogin={() => setIsLoggedIn(true)} />}

        {/* ✅ Employee login popup */}
        {showEmployeeLogin && (
          <EmployeeLogin
            onLogin={() => setIsEmployeeLoggedIn(true)}
            onClose={() => setShowEmployeeLogin(false)}
          />
        )}
      </header>
    </div>
  );
}

export default Nav;
