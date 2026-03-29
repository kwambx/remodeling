import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeRegister({ onClose }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8000/api/employee/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          department,
          position,
        }),
      });

      const data = await res.json();
      console.log("Backend error:", data);
      if (res.ok) {
        setStatus("Registration successful!");
        // Navigate to login page
        navigate("/employeelogin");
      } else {
        setStatus("Error: " + JSON.stringify(data));
      }
    } catch (err) {
      console.error("Registration failed:", err);
      setStatus("Failed to register.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
      <div className="flex w-200 h-125 bg-white rounded-lg shadow-lg overflow-hidden relative">
        {success && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow">
            Registration successful!
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded shadow">
            {error}
          </div>
        )}

        {/* Left Side */}
        <div className="w-1/2 bg-teal-100 flex flex-col items-center justify-center text-black p-6">
          <h2 className="text-2xl font-bold mb-4">Get Started</h2>
          <p className="text-center text-sm">
            Join our team today and manage your profile easily.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-1/2 p-8">
          <div className="flex justify-between mb-6">
            <button
              className="text-black font-semibold"
              onClick={() => {
                if (onClose) onClose();
                navigate("/employeelogin");
              }}
            >
              Log In
            </button>
            <button className="text-black font-semibold">Register</button>
          </div>

          <h2 className="text-xl font-bold mb-4">Employee Register</h2>
          <form onSubmit={handleSubmit} className="space-y-4 ">
         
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
            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
            <button
              type="submit"
              className="w-50 bg-black text-white py-2 rounded "
            >
              Register
            </button>
          </form>

          <button
            onClick={onClose}
            className="mt-4 text-sm text-black "
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeRegister;
