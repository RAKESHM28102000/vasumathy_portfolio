import { NavLink } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";

export default function Footer() {
  const navClass = ({ isActive }) =>
    isActive
      ? "text-accent1 font-semibold"
      : "hover:text-accent1 transition";

  return (
    <footer className="bg-primary text-white pt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="flex items-center gap-3 mb-3">
            <FaPhoneAlt className="text-accent2" />
            +91 93451 52066
          </p>
          <p className="flex items-center gap-3 mb-3">
            <FaEnvelope className="text-accent2" />
            vasumathvmurugesan10@gmail.com
          </p>
          <p className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-accent2" />
            Chennai, India
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><NavLink to="/" className={navClass}>Home</NavLink></li>
            <li><NavLink to="/about" className={navClass}>About</NavLink></li>
            <li><NavLink to="/skills" className={navClass}>Skills</NavLink></li>
            <li><NavLink to="/work" className={navClass}>Work</NavLink></li>
            <li><NavLink to="/contact" className={navClass}>Contact</NavLink></li>
          </ul>
        </div>

        {/* SOCIAL & CREDIT */}
        <div>
          <h3 className="text-xl font-bold mb-4">Connect</h3>

          <div className="flex gap-4 mb-6 text-2xl">
            <a
              href="https://www.linkedin.com/in/vasumathy-m-7676ab28a/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent1 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.linkedin.com/in/vasumathy-m-7676ab28a/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent1 transition"
            >
              <FaGlobe />
            </a>
          </div>

          <p className="text-sm text-cyan-300 leading-relaxed">
            Website created by{" "}
            <a
              href="https://inspireloop.onrender.com"
              target="_blank"
              rel="noreferrer"
              className="text-accent1 font-semibold underline hover:underline"
            >
              "Rakesh InspireLoop Tech"
            </a>
          </p>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/20 mt-10 py-4 text-center text-sm">
        © {new Date().getFullYear()} Vasumathy M. All rights reserved.
      </div>
    </footer>
  );
}
