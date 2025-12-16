import { FaBriefcase, FaFileInvoiceDollar, FaChartLine } from "react-icons/fa";

export default function Work() {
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
          <div
            data-aos="fade-up"
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            {/* CONTENT */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <FaFileInvoiceDollar className="text-accent1 text-3xl" />
                <h2 className="text-2xl font-semibold text-white">
                  Audit Intern
                </h2>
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

            {/* CERTIFICATE */}
            <div className="bg-[#1E1E1E] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <img
                src="/cert-audit-internship.jpg"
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
          <div
            data-aos="fade-up"
            className="grid md:grid-cols-2 gap-10 items-center md:flex-row-reverse"
          >
            {/* CERTIFICATE */}
            <div className="bg-[#1E1E1E] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <img
                src="/cert-financial-analyst-internship.jpg"
                alt="Financial Analyst Internship Certificate"
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-center">
                <p className="text-sm text-gray-400">
                  Financial Analyst Internship Certificate – Unified Mentor
                </p>
              </div>
            </div>

            {/* CONTENT */}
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

      </div>
    </section>
  );
}
