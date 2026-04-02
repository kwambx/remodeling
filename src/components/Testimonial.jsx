import React, { useState, useEffect } from "react";
import heroimg from "../assets/heroimg.jpg";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Fetch testimonials from backend
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/testimonials/");
        const data = await res.json();

        // Map backend fields to frontend format
        const formatted = data.map((item) => ({
          text: item.message, // from ContactMessage model
          author: `${item.first_name} ${item.last_name}`,
        }));

        setTestimonials(formatted);
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
      }
    };

    fetchTestimonials();
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="flex flex-col md:flex-row items-center bg-teal-100 p-3 relative">
      <div className="md:w-1/2 p-6 ">
        <img
          src={heroimg}
          alt="Handyman with toolbox"
          className="rounded shadow w-full h-150 object-cover"
        />
      </div>

      <div className="md:w-1/2 p-6 relative items-center">
        <h3 className="text-2xl font-bold mb-6 text-center">Testimonials</h3>

        {testimonials.length > 0 ? (
          <div
            key={currentIndex}
            className="transition-transform duration-700 ease-in-out transform"
          >
            <p className="italic text-gray-700  text-center mb-4">
              "{testimonials[currentIndex].text}"
            </p>
            <p className="font-semibold text-center text-gray-800">
              - {testimonials[currentIndex].author}
            </p>
          </div>
        ) : (
          <p className="text-gray-600">No testimonials yet.</p>
        )}

        {/* Arrows */}
        {testimonials.length > 1 && (
          <div className="flex justify-between mt-6">
            <button
              onClick={prevTestimonial}
              className="bg-black text-white px-4 py-2 rounded"
            >
              ← Prev
            </button>
            <button
              onClick={nextTestimonial}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
