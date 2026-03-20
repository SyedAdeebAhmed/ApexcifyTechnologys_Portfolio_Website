import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Github, ExternalLink } from "lucide-react";

const Contact = ({ darkMode = false }) => {
  const colors = darkMode
    ? {
        bg: "bg-gray-900",
        textPrimary: "text-white",
        inputBg: "bg-gray-800",
        inputText: "text-white",
        buttonBg: "bg-orange-500",
        buttonText: "text-white",
      }
    : {
        bg: "bg-white",
        textPrimary: "text-gray-900",
        inputBg: "bg-gray-100",
        inputText: "text-gray-900",
        buttonBg: "bg-orange-500",
        buttonText: "text-white",
      };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7g26mmq",
        "template_d0spycd",
        e.target,
        "vbxyehBkIXwyk09d4"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error(error.text);
          alert("Failed to send message.");
        }
      );
  };

  return (
    <section
      id="contact"
      className={`relative ${colors.bg} py-20 px-4 sm:px-6 md:px-12 min-h-screen`}
    >
      {/* ✅ Light Subtle Top Shade */}
      <div
        className={`absolute top-0 left-0 w-full h-14 pointer-events-none ${
          darkMode
            ? "bg-gradient-to-b from-gray-800/60 to-gray-900"
            : "bg-gradient-to-b from-gray-50 to-white"
        }`}
      />

      <motion.div
        className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 md:gap-12 relative z-10"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Left: Contact Info */}
        <motion.div className="flex-1 flex flex-col gap-6" variants={item}>
          <motion.h2
            className={`text-3xl sm:text-4xl md:text-5xl font-extrabold ${colors.textPrimary}`}
            variants={item}
          >
            Get In Touch
          </motion.h2>

          <motion.p
            className={`text-base sm:text-lg md:text-xl ${colors.textPrimary}`}
            variants={item}
          >
            Reach out via email, phone, or connect on GitHub/LinkedIn.
          </motion.p>

          <motion.div className="flex flex-col gap-4 mt-4" variants={item}>
            {/* Email */}
            <div className={`flex items-center gap-4 p-4 rounded-lg ${colors.inputBg} shadow-lg`}>
              <Mail size={20} className="text-orange-500 shrink-0" />
              <span
              className={`${colors.textPrimary} text-xs sm:text-sm md:text-base break-all w-full min-w-0`}
                >
                syed.adeebahmed.naqvi@gmail.com
              </span>
            </div>

            {/* Phone */}
            <div className={`flex items-center gap-4 p-4 rounded-lg ${colors.inputBg} shadow-lg`}>
              <Phone size={20} className="text-orange-500 shrink-0" />
              <span className={colors.textPrimary}>
                +92 3034481150
              </span>
            </div>

            {/* Location */}
            <div className={`flex items-center gap-4 p-4 rounded-lg ${colors.inputBg} shadow-lg`}>
              <MapPin size={20} className="text-orange-500 shrink-0" />
              <span className={colors.textPrimary}>
                Sindh, Pakistan
              </span>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div className="flex gap-6 mt-6" variants={item}>
            <a
              href="https://github.com/SyedAdeebAhmed"
              target="_blank"
              rel="noopener noreferrer"
              className={`${colors.textPrimary} hover:text-orange-500 transition`}
            >
              <Github size={28} />
            </a>

            <a
              href="https://www.linkedin.com/in/syed-adeeb-ahmed-b885a6266/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${colors.textPrimary} hover:text-orange-500 transition`}
            >
              <ExternalLink size={28} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          className="flex-1 flex flex-col gap-6"
          onSubmit={handleSubmit}
          variants={item}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className={`w-full px-4 py-3 rounded-lg ${colors.inputBg} ${colors.inputText} outline-none`}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className={`w-full px-4 py-3 rounded-lg ${colors.inputBg} ${colors.inputText} outline-none`}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className={`w-full px-4 py-3 rounded-lg ${colors.inputBg} ${colors.inputText} outline-none`}
          />

          <button
            type="submit"
            className={`w-full px-6 py-3 rounded-full font-semibold ${colors.buttonBg} ${colors.buttonText} hover:scale-105 transition`}
          >
            Send Message
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Contact;