import { FaUserGraduate, FaUniversity, FaBriefcase, FaChartLine } from "react-icons/fa";

export default function About() {
  return (
    <section className="pt-24 min-h-screen bg-[#121212] text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <div
          data-aos="fade-up"
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-accent1">
            About Me
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            A motivated finance professional in the making, with academic
            excellence and practical exposure in audit and financial analysis.
          </p>
        </div>

        {/* ABOUT CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div data-aos="fade-right">
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Who I Am
            </h2>
            <p className="leading-relaxed text-gray-300 mb-6">
              I am an MBA Finance student at the University of Madras with a
              strong academic background in commerce. I have gained hands-on
              experience through an Audit Internship, where I worked on GST
              compliance, audit documentation, and financial verification.
            </p>

            <p className="leading-relaxed text-gray-300">
              In addition, I completed a virtual Financial Analyst internship,
              which strengthened my skills in financial statement analysis,
              ratio analysis, and performance evaluation. I am passionate about
              finance, accounting, and data-driven financial decision-making.
            </p>
          </div>

          {/* RIGHT ILLUSTRATION CARDS */}
          <div
            data-aos="fade-left"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <InfoCard
              icon={<FaUserGraduate />}
              title="Education"
              desc="MBA – Finance & Marketing (University of Madras) and B.Com (General)"
            />

            <InfoCard
              icon={<FaBriefcase />}
              title="Practical Exposure"
              desc="Audit Internship with GST compliance and financial verification"
            />

            <InfoCard
              icon={<FaChartLine />}
              title="Analytical Skills"
              desc="Financial statement analysis, ratios, trends & forecasting"
            />

            <InfoCard
              icon={<FaUniversity />}
              title="Career Focus"
              desc="Aspiring Finance & Financial Analyst roles"
            />
          </div>
        </div>

        {/* EDUCATION TIMELINE */}
        <div className="mt-20">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold text-center text-accent1 mb-10"
          >
            Education
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            <TimelineItem
              year="2024 – 2026"
              title="MBA – Finance & Marketing"
              place="University of Madras"
            />
            <TimelineItem
              year="2021 – 2024"
              title="B.Com (General)"
              place="Chellammal Women’s College"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

/* COMPONENTS */

function InfoCard({ icon, title, desc }) {
  return (
    <div className="bg-[#1E1E1E] p-6 rounded-xl shadow-lg border border-white/10">
      <div className="text-accent1 text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-lg mb-2 text-white">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}

function TimelineItem({ year, title, place }) {
  return (
    <div
      data-aos="fade-up"
      className="flex gap-6 items-start bg-[#1E1E1E] p-6 rounded-xl border border-white/10"
    >
      <span className="text-accent2 font-semibold min-w-[90px]">{year}</span>
      <div>
        <h4 className="font-semibold text-lg text-white">{title}</h4>
        <p className="text-gray-400">{place}</p>
      </div>
    </div>
  );
}
