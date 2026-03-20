import { motion } from "framer-motion"; 
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import resumePdf from "../assets/Resume.pdf"; // make sure your resume is here

const Hero = ({ darkMode }) => {
  const lightColors = {
    bg: "bg-gradient-to-br from-orange-100 via-white to-orange-50",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    highlight: "from-orange-500 to-amber-500",
    tag: "bg-orange-100 text-orange-600",
    button: "from-orange-500 to-amber-500",
    card: "bg-white/70",
  };

  const darkColors = {
    bg: "bg-gradient-to-br from-black via-gray-900 to-gray-800",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    highlight: "from-orange-400 to-amber-500",
    tag: "bg-orange-500/10 text-orange-400",
    button: "from-orange-500 to-amber-500",
    card: "bg-white/10",
  };

  const colors = darkMode ? darkColors : lightColors;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex flex-col justify-center items-center px-6 pt-20 md:pt-28 ${colors.bg}`}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl text-center"
      >
        {/* Tag / Role */}
        <motion.div variants={item} className="mt-2 md:mt-4">
          <span
            className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${colors.tag}`}
          >
            Software Engineer | Next.js | MERN | AI/ML
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={item}
          className={`mt-6 text-4xl md:text-6xl font-extrabold leading-tight ${colors.textPrimary}`}
        >
          Building Scalable & Modern{" "}
          <span
            className={`bg-gradient-to-r ${colors.highlight} bg-clip-text text-transparent`}
          >
            Web Applications
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={item}
          className={`mt-5 md:mt-6 text-lg md:text-xl ${colors.textSecondary}`}
        >
          I specialize in crafting high-performance web apps using modern
          technologies with focus on clean design, scalability, and user
          experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="mt-8 md:mt-12 flex justify-center gap-4 flex-wrap"
        >
          <a
            href="#projects"
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r ${colors.button} shadow-md hover:shadow-xl hover:scale-105 transition duration-300`}
          >
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className={`flex items-center gap-2 px-6 py-3 rounded-full border ${colors.textPrimary} border-orange-400 hover:bg-orange-500 hover:text-white hover:scale-105 transition duration-300`}
          >
            <Mail size={18} />
            Contact Me
          </a>

          {/* Resume Button */}
          <a
            href={resumePdf}
            download="Syed_Adeeb_Resume.pdf"
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r ${colors.button} shadow-md hover:shadow-xl hover:scale-105 transition duration-300`}
          >
            Resume
            <ArrowRight size={18} />
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={item}
          className="flex justify-center gap-4 mt-6 md:mt-8"
        >
          <a
            href="https://github.com/SyedAdeebAhmed"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full ${colors.card} backdrop-blur-md hover:scale-110 hover:-translate-y-1 transition duration-300`}
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/syed-adeeb-ahmed-b885a6266/"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full ${colors.card} backdrop-blur-md hover:scale-110 hover:-translate-y-1 transition duration-300`}
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#contact"
            className={`p-3 rounded-full ${colors.card} backdrop-blur-md hover:scale-110 hover:-translate-y-1 transition duration-300`}
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;