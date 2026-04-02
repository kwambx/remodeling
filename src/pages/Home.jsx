import React, { useState } from "react";
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import Testimonials from "../components/Testimonial";
import ContactUs from "./ContactUs";
import Team from "../components/Team";
import EmployeeRegister from "../components/EmployeeRegister";
import Services from "./Services";

function HomePage({ employees }) {
  const [employee, setEmployees] = useState(
    JSON.parse(localStorage.getItem("employees")) || [],
  );

  return (
   <div className="flex flex-col bg-white">
  <section id="hero" className="py-4">
    <Hero />
  </section>

  <section id="about" className="py-4">
    <AboutUs />
  </section>

  <section id="services" className="py-4">
    <Services />
  </section>

  <section id="testimonials" className="py-4">
    <Testimonials />
  </section>

  <section id="team" className="py-4">
    <Team employees={employees} />
  </section>

  <section id="contact" className="py-6">
    <ContactUs />
  </section>
</div>

  );
}

export default HomePage;
