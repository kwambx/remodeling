import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Login successful, pass user info to parent
        onLogin(data);
        setError("");
        navigate("/team");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
      <div className="flex w-200 h-125 bg-white rounded-lg shadow-lg overflow-hidden relative">
        {error && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded shadow">
            {error}
          </div>
        )}

        {/* Left Side */}
        <div className="w-1/2 bg-teal-100 flex flex-col items-center justify-center text-black p-6">
          <h2 className="text-2xl font-bold mb-4">Welcome Back</h2>
          <p className="text-center text-sm">
            Sign in to access your team dashboard.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-1/2 p-8">
          <div className="flex justify-between mb-6">
            <button className="text-black font-semibold">Log In</button>
            <button
              className="text-black font-semibold"
              onClick={() => navigate("/userregister")}
            >
              Register
            </button>
          </div>

          <h2 className="text-xl font-bold mb-4">User Login</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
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
              Sign In
            </button>
          </form>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-sm text-black"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;
