import React, { useEffect, useState } from "react";

function Services() {
  const [visibleCards, setVisibleCards] = useState([false, false, false]);

  useEffect(() => {
    // Show cards one by one with staggered delay
    const timers = visibleCards.map((_, i) =>
      setTimeout(() => {
        setVisibleCards((prev) => {
          const newState = [...prev];
          newState[i] = true;
          return newState;
        });
      }, i * 500) // 10ms, 500ms, 1000ms
    );

    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  const cards = [
    {
      title: "Carpentry",
      text: "From custom furniture to intricate woodwork, we bring your vision to life with precision and skill."
    },
    {
      title: "Plumbing",
      text: "Trust our plumbing experts to handle installations, repairs, and maintenance with efficiency and expertise."
    },
    {
      title: "Electrical Work",
      text: "Our electrical services ensure your systems work safely and flawlessly, from wiring to repairs."
    }
  ];

  return (
    <section id="services" className="py-25 bg-teal-100">
      <h3 className="text-2xl font-bold text-center mb-8">Our Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`bg-white p-6 rounded shadow transform transition-all duration-700 ease-out
              ${visibleCards[i] ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
          >
            <h4 className="font-semibold text-lg mb-2">{card.title}</h4>
            <p className="text-gray-600">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
