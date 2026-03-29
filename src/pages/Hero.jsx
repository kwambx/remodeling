import React, { useEffect, useState } from "react";
import background from"../assets/bg.jpg"
import { Link } from "react-router-dom";
function Hero(){
  const [showButton, setShowButton] = useState(false);
  const [showServices, setShowServices] = useState(false);
  
  const [showRegister, setShowRegister] = useState(false);



  useEffect(() => {
   
    const timer = setTimeout(() => setShowButton(true), 1000);
   
    const servicesTimer = setTimeout(() => setShowServices(true), 1500);
    return () => {
      clearTimeout(timer);
      clearTimeout(servicesTimer);
    };
  }, []);



return(

      <main className="flex flex-col md:flex-row my-15 mb-0 ">

  <div className="bg-teal-100 p-8 flex flex-col justify-center ">
    <h2 className="text-3xl font-bold mb-4 text-gray-800">Fixer</h2>
    <p className="text-lg text-gray-700 mb-6">Excellence in Every Home Upgrade</p>
    <p className="text-gray-600 mb-6">
      Welcome to Fixer, where we provide masterful handyman services for all your home needs.
      From carpentry to plumbing and electrical work, we stand out through reliability and transparent pricing.
    </p>
    {showButton && (
     <Link to="/about"><button className="bg-black text-white px-6 py-3 w-40 rounded shadow hover:black transition">
        Explore More
      </button></Link>
    )}
  </div>


  <div className="w-200">
    <img
      src={background}
      alt="Handyman working"
      className="w-full h-full object-cover"
    />
  </div>
</main>



)





}
export default Hero