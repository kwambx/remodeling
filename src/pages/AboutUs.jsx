import plumber1 from "../assets/plumber1.jpg"
function AboutUs(){
    return(

<>
    

    <section
        id="about"
        className="p-8 bg-white flex flex-col md:flex-row items-center my-50"
      >
        <div className="md:w-1/2 p-6">
          <h3 className="text-2xl font-bold mb-4">About Us</h3>
          <p className="text-gray-700 mb-4">
            At Fixer, we believe every home deserves excellence. Our team of
            skilled professionals brings years of experience in carpentry,
            plumbing, and electrical work. We pride ourselves on transparent
            pricing and reliable service that keeps your home running smoothly.
          </p>
          <p className="text-gray-700">
            Whether it’s a small repair or a major upgrade, we’re here to make
            sure your home is safe, functional, and beautiful.
          </p>
        </div>
        <div className="md:w-1/2 p-6">
          <img
            src={plumber1}
            alt="About Fixer team"
            className="rounded shadow w-full h-auto object-cover"
          />
        </div>
      </section>



    
    
   </>


    )
}
export default AboutUs