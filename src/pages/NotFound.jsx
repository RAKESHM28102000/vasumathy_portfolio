import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#121212] text-[#E0E0E0] px-6">
      <div
        data-aos="fade-up"
        className="text-center max-w-xl bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/20 shadow-xl"
      >
        {/* ICON */}
        <div className="flex justify-center mb-6">
          <FaExclamationTriangle className="text-accent1 text-6xl" />
        </div>

        {/* TEXT */}
        <h1 className="text-6xl font-extrabold text-accent1 mb-4">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-400 mb-8 leading-relaxed">
          Oops! The page you are looking for doesn’t exist or may have been
          moved. Please check the URL or return to the homepage.
        </p>

        {/* BUTTON */}
        <Link
          to="/"
          className="inline-block bg-accent1 text-primary px-8 py-3 rounded-lg font-semibold
                     hover:bg-accent2 transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </section>
  );
}
