import React, { useState, useEffect } from "react";

function Team() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/team/")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching team:", err));
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold mb-2 text-center text-black">Team</h1>{" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8 my-30">
        {employees.map((emp) => (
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
          </div>
        ))}
      </div>
    </>
  );
}

export default Team;
