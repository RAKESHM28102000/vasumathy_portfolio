import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="pt-24 min-h-screen bg-[#121212] text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-6">

        {/* PAGE TITLE */}
        <div data-aos="fade-up" className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-accent1">
            Contact Me
          </h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Feel free to reach out for internships, collaborations, or any queries.
          </p>
        </div>

        {/* CONTACT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* LEFT: CONTACT INFO */}
          <div data-aos="fade-right" className="space-y-8">
            <h2 className="text-2xl font-semibold mb-6 text-white">Get in Touch</h2>

            <ContactCard
              icon={<FaPhone />}
              title="Phone"
              desc="+91 93451 52066"
            />

            <ContactCard
              icon={<FaEnvelope />}
              title="Email"
              desc="vasumathvmurugesan10@gmail.com"
            />

            <ContactCard
              icon={<FaMapMarkerAlt />}
              title="Location"
              desc="Chennai, India"
            />
          </div>

          {/* RIGHT: FORM + MAP */}
          <div data-aos="fade-left" className="space-y-8">
            {/* FORM */}
            <form className="bg-[#1E1E1E] p-6 rounded-xl shadow-lg border border-white/10 space-y-4">
              <h3 className="text-xl font-semibold mb-4 text-white">Send a Message</h3>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-[#121212] border border-white/20 text-white focus:outline-none focus:border-accent1"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-lg bg-[#121212] border border-white/20 text-white focus:outline-none focus:border-accent1"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 rounded-lg bg-[#121212] border border-white/20 text-white focus:outline-none focus:border-accent1"
              />
              <button
                type="submit"
                className="bg-accent2 text-primary px-6 py-3 rounded-lg font-semibold hover:bg-accent1 transition duration-300"
              >
                Send Message
              </button>
            </form>

            {/* MAP PLACEHOLDER */}
            <div className="w-full h-64 rounded-xl overflow-hidden border border-white/10 shadow-lg">
              <iframe
                title="Chennai Map"
                src="https://maps.google.com/maps?q=Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* COMPONENT: CONTACT CARD */
function ContactCard({ icon, title, desc }) {
  return (
    <div className="flex items-center gap-4 bg-[#1E1E1E] p-4 rounded-xl shadow border border-white/10 hover:border-accent1 transition">
      <div className="text-accent1 text-2xl">{icon}</div>
      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-gray-400">{desc}</p>
      </div>
    </div>
  );
}
