import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeLogin({ onLogin, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/api/employee/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        // ✅ Save employee token
        localStorage.setItem("employeeToken", data.token || data.access);

        // ✅ Notify Nav immediately
        if (onLogin) onLogin();

        setSuccess(true);
        setStatus("Login successful!");
        navigate("/form");
      } else {
        setError(data.error);
        setStatus("Error: " + data.error);
      }
    } catch (err) {
      console.error("Login failed:", err);
      setStatus("Failed to login.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
      <div className="flex w-200 h-125 bg-white rounded-lg shadow-lg overflow-hidden relative">
        {success && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow">
            Login successful!
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded shadow">
            {error}
          </div>
        )}

        {/* Left Side */}
        <div className="w-1/2 bg-teal-100 flex flex-col items-center justify-center text-black p-6">
          <h2 className="text-2xl font-bold mb-4">Welcome Back</h2>
          <p className="text-center text-sm">
            Log in to manage your employee profile.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-1/2 p-8">
          <div className="flex justify-between mb-6">
            <button className="text-black font-semibold">Log In</button>
            <button
              className="text-black font-semibold"
              onClick={() => {
                if (onClose) onClose();
                navigate("/employeeregister");
              }}
            >
              Register
            </button>
          </div>

          <h2 className="text-xl font-bold mb-4">Employee Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
            <button
              type="submit"
              className="w-50 bg-black text-white py-2 rounded"
            >
              Log In
            </button>
          </form>

          <button onClick={onClose} className="mt-4 text-sm text-black">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeLogin;
