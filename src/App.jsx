import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";   // ✅ Import Home
import AOS from "aos";
import "aos/dist/aos.css";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Work from "./pages/Work";
import Contact from "./pages/Contact";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="bg-[#121212] text-[#E0E0E0] relative overflow-hidden min-h-screen flex flex-col">
      <Navbar />

      {/* Page Content */}
      <main className="pt-24 grow overflow-hidden">
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/work" element={<Work />} />
     n    <Route path="/contact" element={<Contact />} />

         

          {/* Optional: redirect unknown routes to Home */}
          <Route path="*" element={<Navigate to="/" />} />
    
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
