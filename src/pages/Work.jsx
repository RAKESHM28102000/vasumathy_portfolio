import { useState } from "react";
import { FaFileInvoiceDollar, FaChartLine, FaTimes, FaExternalLinkAlt } from "react-icons/fa";

export default function Work() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="pt-24 min-h-screen bg-[#121212] text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-6">

        {/* PAGE TITLE */}
        <div data-aos="fade-up" className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-accent1">
            Internship Experience
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Practical exposure gained through internships in audit, GST
            compliance, and financial analysis.
          </p>
        </div>

        {/* INTERNSHIP CARDS */}
        <div className="space-y-16">

          {/* AUDIT INTERNSHIP */}
          <div data-aos="fade-up" className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <FaFileInvoiceDollar className="text-accent1 text-3xl" />
                <h2 className="text-2xl font-semibold text-white">Audit Intern</h2>
              </div>

              <p className="text-gray-400 mb-2">
                <strong className="text-white">NA Vishvanathan & Co</strong>
                <span className="ml-2 text-sm text-gray-500">
                  (May 2025 – June 2025)
                </span>
              </p>

              <ul className="list-disc ml-6 text-gray-400 space-y-2">
                <li>Assisted in audit procedures and verification of financial records.</li>
                <li>Worked on GST filings, compliance documentation, and returns.</li>
                <li>Supported senior auditors in report preparation and reviews.</li>
                <li>Gained hands-on exposure to real-time client financial data.</li>
              </ul>
            </div>

            <div
              onClick={() => setSelectedImage("/images/certificates/internship-1.jpeg")}
              className="cursor-pointer bg-[#1E1E1E] rounded-xl overflow-hidden shadow-lg border border-white/10 hover:border-accent1 transition"
            >
              <img
                src="/images/certificates/internship-1.jpeg"
                alt="Audit Internship Certificate"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center">
                <p className="text-sm text-gray-400">
                  Audit Internship Certificate – NA Vishvanathan & Co
                </p>
              </div>
            </div>
          </div>

          {/* FINANCIAL ANALYST INTERNSHIP */}
          <div data-aos="fade-up" className="grid md:grid-cols-2 gap-10 items-center">
            <div
              onClick={() => setSelectedImage("/images/certificates/internship-2.png")}
              className="cursor-pointer bg-[#1E1E1E] rounded-xl overflow-hidden shadow-lg border border-white/10 hover:border-accent1 transition"
            >
              <img
                src="/images/certificates/internship-2.png"
                alt="Financial Analyst Internship Certificate"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center">
                <p className="text-sm text-gray-400">
                  Financial Analyst Internship Certificate – Unified Mentor
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-4">
                <FaChartLine className="text-accent1 text-3xl" />
                <h2 className="text-2xl font-semibold text-white">
                  Financial Analyst Intern (Virtual)
                </h2>
              </div>

              <p className="text-gray-400 mb-2">
                <strong className="text-white">Unified Mentor</strong>
                <span className="ml-2 text-sm text-gray-500">
                  (March 2025 – April 2025)
                </span>
              </p>

              <ul className="list-disc ml-6 text-gray-400 space-y-2">
                <li>Performed financial statement analysis to assess performance.</li>
                <li>Worked on ratio analysis, trend analysis, and forecasting basics.</li>
                <li>Prepared reports to support financial decision-making.</li>
                <li>Strengthened analytical and problem-solving skills.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 🔥 VIEW INTERNSHIP WORK BUTTON */}
        <div data-aos="fade-up" className="mt-24 text-center">
          <a
            href="https://1drv.ms/f/c/25021601ad72f74e/IgDUHEa06GPxTL0S0qSIlhxKAWyJwo5XFxUWq3Cc1l_R0cY?e=dsBE1Y"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl
                       border-2 border-accent1 text-accent1 font-semibold
                       hover:bg-accent1 hover:text-primary
                       transform hover:scale-105
                       shadow-lg hover:shadow-accent1/40
                       transition-all duration-300"
          >
            <FaExternalLinkAlt />
            View Internship Works
          </a>
        </div>

      </div>

      {/* FULLSCREEN IMAGE MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl hover:text-accent1 transition"
            onClick={() => setSelectedImage(null)}
          >
            <FaTimes />
          </button>

          <img
            src={selectedImage}
            alt="Internship Certificate Full View"
            className="max-w-full max-h-[90vh] rounded-lg shadow-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
