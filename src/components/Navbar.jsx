import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-accent1 font-semibold"
      : "hover:text-accent1 transition";

  return (
    <nav className="bg-white/10 backdrop-blur-md p-6 text-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">Vasumathy M</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <NavLink to="/" className={navLinkStyle}>Home</NavLink>
          <NavLink to="/about" className={navLinkStyle}>About</NavLink>
          <NavLink to="/skills" className={navLinkStyle}>Skills</NavLink>
          <NavLink to="/work" className={navLinkStyle}>Work</NavLink>
          <NavLink to="/contact" className={navLinkStyle}>Contact</NavLink>
        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-primary overflow-hidden transition-all duration-500 ease-in-out
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col items-center space-y-4 py-6 bg-white/10 backdrop-blur-md rounded-xl p-6 text-black">
          <NavLink onClick={() => setOpen(false)} to="/" className={navLinkStyle}>
            Home
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/about" className={navLinkStyle}>
            About
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/skills" className={navLinkStyle}>
            Skills
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/work" className={navLinkStyle}>
            Work
          </NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact" className={navLinkStyle}>
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
