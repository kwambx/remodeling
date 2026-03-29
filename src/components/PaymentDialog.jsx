import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function PaymentDialog({ onClose, onSuccess }) {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

const handlePay = async () => {
  try {
    const res = await axios.post("http://localhost:8000/api/initiate-payment/", { phone });

    if (res.data.ResponseCode === "0") {
      const checkStatus = async (phone) => {
        const statusRes = await axios.get(
          `http://localhost:8000/api/payment_status/?phone=${phone}`
        );
        if (statusRes.data.status === "success") {
          setMessage({ type: "success", text: "Registration successful!" });
          setTimeout(() => navigate("/login"), 2000);
        } else {
          setTimeout(() => checkStatus(phone), 3000); // ✅ pass phone again
        }
      };
      checkStatus(phone); // ✅ initial call with phone
    } else {
      setMessage({ type: "error", text: "Payment initiation failed: " + res.data.errorMessage });
    }
  } catch (err) {
    setMessage({ type: "error", text: "Payment failed. Please try again." });
  }
};


  // auto-dismiss messages after 3 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96 relative">
        {/* ✅ Prompt message */}
        {message && (
          <div
            className={`absolute top-2 right-2 px-3 py-2 rounded shadow-lg ${
              message.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            {message.text}
          </div>
        )}

        <h2 className="text-xl font-bold mb-4">Enter Phone Number</h2>
        <input
          type="text"
          placeholder="2547XXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="bg-gray-300 text-black px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handlePay}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentDialog;
