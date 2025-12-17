import { Typewriter } from "react-simple-typewriter";
import Beams from "../components/Beams";
import Skills from "./Skills";
import Work from "./Work";
import About from "./About";
import Contact from "./Contact"


export default function Home() {
  return (
  <>
    <section className="relative pt-24 min-h-screen flex items-center justify-center overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 w-full h-full min-h-150 md:min-h-175 lg:min-h-200 z-0">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div
          className="
            grid grid-cols-1 md:grid-cols-2 gap-12 items-center
            bg-white/20 backdrop-blur-md
            rounded-2xl p-6 md:p-10
            shadow-xl border border-white/20
          "
        >

          {/* IMAGE SECTION */}
          <div
            data-aos="fade-right"
            className="flex justify-center"
          >
            <img
              src="/images/image_vasu.jpeg"
              alt="Vasumathy M"
              className="
                w-48 h-48
                sm:w-64 sm:h-64
                md:w-80 md:h-80
                rounded-full object-contain
                border-8 border-accent1
                shadow-2xl
              "
            />
          </div>

          {/* INTRO SECTION */}
          <div
            data-aos="fade-left"
            className="text-white text-center md:text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
              Hi, I’m <span className="text-accent1">Vasumathy</span>
            </h1>

            {/* TYPEWRITER */}
            <h2 className="text-xl sm:text-2xl md:text-3xl mt-4 font-semibold text-accent1">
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

            <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              MBA Finance student with strong knowledge in accounting, corporate
              finance, and taxation. Experienced in audit procedures, GST
              compliance, and financial statement analysis, with a keen interest
              in finance and analyst roles.
            </p>

            {/* CTA BUTTONS */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="/contact"
                className="
                  bg-accent2 text-primary px-6 py-3 rounded-lg font-semibold
                  hover:bg-accent1 transition duration-300
                "
              >
                Contact Me
              </a>

              <a
                href="/vasumathy_resume.pdf"
                className="
                  border-2 border-accent1 px-6 py-3 rounded-lg font-semibold
                  hover:bg-accent1 hover:text-primary transition duration-300
                "
              >
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
    <About/>
    <Skills/>
    <Work/>
    <Contact/>
    </>
  );
}
