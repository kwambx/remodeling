import React from "react";
import Nav from "./Nav";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#eceee7]">
      <Nav />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
