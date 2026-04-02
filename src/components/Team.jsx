import React, { useState, useEffect } from "react";
import PaymentDialog from "./PaymentDialog";

function Team() {
  const [employees, setEmployees] = useState([]);
  const [isPaid, setIsPaid] = useState(false); // track payment status
  const [showDialog, setShowDialog] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8000/api/team/")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching team:", err));
  }, []);
const handleSelect = async (emp) => {
  if (!isPaid) {
    setShowPayment(true); 
    return;
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:8000/api/select_employee/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // include JWT or session token if your backend requires authentication
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ employee_id: emp.id }),
    });

    const data = await response.json();

    if (response.ok) {
      // Update local state so button turns gray
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === emp.id ? { ...e, is_selected: true } : e
        )
      );
      console.log("Employee selected:", data);
    } else {
      console.error("Selection failed:", data);
    }
  } catch (err) {
    console.error("Error selecting employee:", err);
  }
};


  const handlePayment = async (phone) => {
    try {
      // Initiate payment
      const response = await fetch(
        "http://127.0.0.1:8000/api/initiate_payment/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        console.log("Payment initiated:", data);
        setShowPayment(false);

        // Poll payment status until confirmed
        const checkStatus = async () => {
          const res = await fetch(
            `http://127.0.0.1:8000/api/payment_status/?phone=${phone}`,
          );
          const statusData = await res.json();

          if (statusData.status === "success") {
            setIsPaid(true);
            console.log("Payment confirmed!");
          } else {
            setTimeout(checkStatus, 3000);
          }
        };

        checkStatus();
      } else {
        console.error("Payment initiation failed:", data);
      }
    } catch (error) {
      console.error("Payment error:", error);
    }
  };

  return (
    <div className="bg-[#eceee7]">
      <h1 className="text-4xl font-bold text-center text-black">Employees</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8">
        {employees .filter(emp => !emp.is_superuser).map((emp) => (
          <div
            key={emp.id}
            className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
          >
            {emp.profile_file && (
              <img
                src={`http://localhost:8000${emp.profile_file}`}
                alt={emp.name}
                className="w-24 h-24 object-cover rounded-full mb-4 border-2 border-teal-500"
              />
            )}
            <h3 className="text-lg font-semibold text-gray-800">
              {emp.name || emp.email}
            </h3>
            <p className="text-gray-600 mt-2">{emp.bio}</p>
            <p className="text-sm text-gray-500 mt-1">
              {emp.department} {emp.position && `• ${emp.position}`}
            </p>

            {/* Black button */}
            <button
              onClick={() => handleSelect(emp)}
              disabled={emp.is_selected} // disable if already selected
              className={`mt-4 px-4 py-2 rounded transition
    ${
      emp.is_selected
        ? "bg-gray-400 text-gray-700 cursor-not-allowed"
        : "bg-black text-white hover:bg-gray-800"
    }`}
            >
              {emp.is_selected ? "Selected" : "Select"}
            </button>
          </div>
        ))}
      </div>

      {/* Dialog box */}
      {showPayment && (
        <PaymentDialog
          onClose={() => setShowPayment(false)}
          onSubmit={handlePayment} // phone number comes from dialog
        />
      )}
    </div>
  );
}

export default Team;
