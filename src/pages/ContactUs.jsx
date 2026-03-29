import React, { useState } from "react";
import electra from "../assets/electra.jpg";

function ContactUs() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    try {
      const res = await fetch("http://localhost:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          phone_number: phone,
          email: email,
          message: message,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("Message submitted successfully!");
        // clear form
        setFirstName("");
        setLastName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Error: " + JSON.stringify(data));
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setStatus("Failed to send message.");
    }
  };

  return (
    <section id="contact" className="relative py-12 my-15">
      <div className="absolute inset-0 bg-cover bg-center">
        <img
          src={electra}
          alt="Handyman working"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-2xl mx-auto bg-white opacity-90 rounded-lg shadow-lg p-18">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">
          Contact Us
        </h2>

        {status && (
          <div className="mb-4 text-center font-semibold text-teal-700">
            {status}
          </div>
        )}

        {/* ✅ Attach handleSubmit */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="First name *"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-1/2 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <input
              type="text"
              placeholder="Last name *"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-1/2 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <input
            type="email"
            placeholder="Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <textarea
            placeholder="Message"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          ></textarea>
          <button
            type="submit"
            className="w-50 bg-black text-white py-2 rounded transition"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;
