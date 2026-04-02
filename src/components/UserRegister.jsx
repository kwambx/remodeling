import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PaymentDialog from "./PaymentDialog";

function UserRegister({ onRegister }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [pendingUser, setPendingUser] = useState(null);
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/register/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password, phone }),
    });

    if (response.ok) {
      setShowPayment(true); // ✅ user exists, now pay
    } else {
      console.error("Registration failed");
    }
  };

  const handlePayment = async (phone) => {
    try {
      // Step 1: Initiate payment
      const response = await fetch(
        "http://127.0.0.1:8000/api/initiate-payment/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        },
      );

      const data = await response.json();

      if (data.ResponseCode === 0 || data.ResponseCode === "0") {
        // Step 2: Poll payment status
        const checkStatus = async () => {
          try {
            const res = await fetch(
              `http://127.0.0.1:8000/api/payment_status/?phone=${phone}`,
            );
            const statusData = await res.json();

            if (statusData.status === "success") {
              // Step 3: Register user
              const registerResponse = await fetch(
                "http://127.0.0.1:8000/api/register/",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(...pendingUser, phone),
                },
              );

              if (registerResponse.ok) {
                // Step 4: Navigate to login
                setShowPayment(false);
                navigate("/login");
              } else {
                console.error("Registration failed after payment");
              }
            } else {
              // Keep checking until confirmed
              setTimeout(checkStatus, 3000);
            }
          } catch (err) {
            console.error("Error checking payment status:", err);
            setTimeout(checkStatus, 3000);
          }
        };

        checkStatus();
      } else {
        console.error("Payment initiation failed", data);
      }
    } catch (error) {
      console.error("Payment error:", error);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
      <div className="flex w-200 h-125 bg-white rounded-lg shadow-lg overflow-hidden relative">
        {/* Left Side */}
        <div className="w-1/2 bg-teal-100 flex flex-col items-center justify-center text-black p-6">
          <h2 className="text-2xl font-bold mb-4">Get Started</h2>
          <p className="text-center text-sm">
            Create your account and join the team.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-1/2 p-8">
          <div className="flex justify-between mb-6">
            <button
              className="text-black font-semibold"
              onClick={() => navigate("/login")}
            >
              Log In
            </button>
            <button className="text-black font-semibold">Register</button>
          </div>

          <h2 className="text-xl font-bold mb-4">User Register</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-2 rounded"
              required
            />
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
              placeholder="2547XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-50 bg-black text-white py-2 rounded"
            >
              Register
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

      {/* ✅ Payment dialog appears after registration */}
      {showPayment && (
        <PaymentDialog
          onClose={() => setShowPayment(false)}
          onSubmit={handlePayment} // pass phone number back
        />
      )}
    </div>
  );
}

export default UserRegister;
