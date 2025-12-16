import {
  FaFileExcel,
  FaCalculator,
  FaChartLine,
  FaMoneyBillWave,
  FaBalanceScale,
  FaChartPie,
} from "react-icons/fa";

export default function Skills() {
  return (
    <section className="pt-24 min-h-screen bg-[#121212] text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div
          data-aos="fade-up"
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-accent1">
            Skills & Certifications
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            A strong combination of analytical, technical, and financial skills
            gained through academic learning and practical experience.
          </p>
        </div>

        {/* SKILLS GRID */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          <SkillCard
            icon={<FaFileExcel />}
            title="Advanced Excel"
            desc="Data analysis, pivot tables, financial functions, and reporting."
          />

          <SkillCard
            icon={<FaCalculator />}
            title="Accounting"
            desc="Journal entries, ledger preparation, final accounts, and reconciliation."
          />

          <SkillCard
            icon={<FaMoneyBillWave />}
            title="Corporate Finance"
            desc="Capital budgeting, cost of capital, and financial decision-making."
          />

          <SkillCard
            icon={<FaChartLine />}
            title="Financial Modeling"
            desc="Building financial models for analysis, forecasting, and valuation."
          />

          <SkillCard
            icon={<FaBalanceScale />}
            title="Budgeting & Forecasting"
            desc="Expense planning, variance analysis, and financial projections."
          />

          <SkillCard
            icon={<FaChartPie />}
            title="Financial Analysis"
            desc="Ratio analysis, trend analysis, and performance evaluation."
          />
        </div>

        {/* CERTIFICATIONS SECTION */}
        <div className="mt-24">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold text-center text-accent1 mb-12"
          >
            Certifications
          </h2>

          <div
            data-aos="fade-up"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          >
            <CertificateCard
              img="/cert-financial-analyst.jpg"
              title="Financial Analyst Certification"
              org="Udemy"
            />

            <CertificateCard
              img="/cert-financial-modeling.jpg"
              title="Financial Modeling & Reporting"
              org="Udemy"
            />

            <CertificateCard
              img="/cert-powerbi.jpg"
              title="Power BI – Basic Dashboard Creation"
              org="Udemy"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

/* COMPONENTS */

function SkillCard({ icon, title, desc }) {
  return (
    <div className="bg-[#1E1E1E] p-6 rounded-xl shadow-lg border border-white/10 hover:border-accent1 transition">
      <div className="text-accent1 text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function CertificateCard({ img, title, org }) {
  return (
    <div className="bg-[#1E1E1E] rounded-xl overflow-hidden shadow-lg border border-white/10 hover:border-accent1 transition">
      <img
        src={img}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h4 className="font-semibold text-lg text-white">{title}</h4>
        <p className="text-sm text-gray-400">{org}</p>
      </div>
    </div>
  );
}
