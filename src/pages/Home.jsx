import React, { useState } from "react";
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import Testimonials from "../components/Testimonial";
import ContactUs from "./ContactUs";
import Team from "../components/Team";
import EmployeeRegister from "../components/EmployeeRegister";
import Services from "../components/Services";


function HomePage({ employees }) {
  const [employee, setEmployees] = useState(
    JSON.parse(localStorage.getItem("employees")) || []
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section id="hero" className="mt-16">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about">
        <AboutUs />
      </section>

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <Testimonials />
      </section>

      {/* Team Section */}
      <section id="team" className="py-12">
        <Team employees={employees} />
      </section>




      {/* Contact Section */}
      <section id="contact">
        <ContactUs />
      </section>
    </div>
  );
}

export default HomePage;
