import React from "react";

function Footer() {
  return (
    <footer className="bg-teal-100 text-gray-800 py-15 px-6 my-15">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
       
        <div>
          <h2 className="text-2xl font-bold mb-4">Fixer</h2>
          <p className="mb-2">Phone: 0703114863</p>
          <p className="mb-2">Email: fixer@gmail.com</p>
          <p className="mb-2">
            Address: Nairobi Olympic
          </p>
      
        </div>

      
        <div>
          <h3 className="text-xl font-semibold mb-4">Connect with Us</h3>
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email *"
              required
              className="w-80 border  rounded p-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                required
                className="h-4 w-4 border-gray-300 rounded"
              />
              <label className="text-gray-700 text-sm">
                Yes, send your newsletter. *
              </label>
            </div>
            <button
              type="submit"
              className="w-50 bg-black text-white py-2 rounded "
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      <div className="text-center mt-8 text-sm text-gray-600">
        © 2026 by Alice .
      </div>
    </footer>
  );
}

export default Footer;
