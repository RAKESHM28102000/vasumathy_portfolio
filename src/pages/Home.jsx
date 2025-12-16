import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <section className="pt-24 min-h-screen bg-secondary flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* IMAGE SECTION */}
        <div
          data-aos="fade-right"
          className="flex justify-center"
        >
          <img
            src="/profile.jpg"
            alt="Vasumathy M"
            className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover
                       border-8 border-accent1 shadow-xl"
          />
        </div>

        {/* INTRO SECTION */}
        <div
          data-aos="fade-left"
          className="text-white text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Hi, I’m <span className="text-accent1">Vasumathy</span>
          </h1>

          {/* TYPING ROLE */}
          <h2 className="text-2xl md:text-3xl mt-4 font-semibold text-accent1">
            <Typewriter
              words={[
                "Finance Intern",
                "MBA (Finance) Student",
                "Aspiring Financial Analyst",
              ]}
              loop
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h2>

          <p className="mt-6 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            MBA Finance student with strong knowledge in accounting, corporate
            finance, and taxation. Experienced in audit procedures, GST
            compliance, and financial statement analysis, with a keen interest
            in finance and analyst roles.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/contact"
              className="bg-accent2 text-primary px-6 py-3 rounded-lg font-semibold
                         hover:bg-accent1 transition duration-300"
            >
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              className="border-2 border-accent1 px-6 py-3 rounded-lg font-semibold
                         hover:bg-accent1 hover:text-primary transition duration-300"
            >
              Download Resume
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
