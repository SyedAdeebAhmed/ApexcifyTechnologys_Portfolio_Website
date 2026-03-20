import { motion } from "framer-motion";
import { Code, Cpu, Database, Cloud, Terminal } from "lucide-react";
import profileImg from "../assets/imgp.png"; // ✅ Correct import

const About = ({ darkMode = false }) => {
  const lightColors = {
    bg: "bg-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    card: "bg-orange-50 shadow-orange-200",
    iconBg: "bg-gradient-to-tr from-orange-400 to-amber-300",
  };

  const darkColors = {
    bg: "bg-gray-900",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    card: "bg-gray-800 shadow-black",
    iconBg: "bg-gradient-to-tr from-orange-500 to-amber-400",
  };

  const colors = darkMode ? darkColors : lightColors;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const skills = [
    { name: "Next.js", icon: <Code size={22} /> },
    { name: "React", icon: <Code size={22} /> },
    { name: "Node.js", icon: <Cpu size={22} /> },
    { name: "MongoDB", icon: <Database size={22} /> },
    { name: "AI/ML", icon: <Cloud size={22} /> },
    { name: "Git & CLI", icon: <Terminal size={22} /> },
  ];

  return (
    <section
      id="about"
      className={`min-h-screen ${colors.bg} px-6 md:px-12 py-24 flex justify-center items-center`}
    >
      <motion.div
        className="max-w-6xl w-full flex flex-col md:flex-row items-center md:items-start gap-12"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Left: Content */}
        <motion.div
          className="flex-1 text-center md:text-left"
          variants={item}
        >
          {/* ✅ Mobile Profile Image */}
          <motion.div
            variants={item}
            className="block md:hidden mb-6 flex justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={profileImg} // ✅ Use imported image
              alt="Profile"
              className="w-32 h-32 object-cover rounded-full border-4 border-orange-400 shadow-[0_0_25px_rgba(251,146,60,0.6)]"
            />
          </motion.div>

          {/* Heading */}
          <h2
            className={`text-4xl md:text-5xl font-extrabold mb-6 tracking-tight ${colors.textPrimary}`}
          >
            About Me
          </h2>

          {/* Summary */}
          <motion.div variants={item} className="space-y-5">
            <p className={`text-xl md:text-2xl leading-relaxed ${colors.textSecondary}`}>
              Hi, I’m{" "}
              <span className="font-bold text-orange-500">
                Syed Adeeb Ahmed
              </span>
              , a{" "}
              <span className="font-bold text-orange-500">
                Software Engineer
              </span>{" "}
              passionate about building
              <span className="font-bold text-orange-500">
                {" "}high-performance
              </span>
              ,
              <span className="font-bold text-orange-500">
                {" "}scalable web applications
              </span>{" "}
              and exploring
              <span className="font-bold text-orange-500">
                {" "}AI/ML technologies
              </span>{" "}
              for smarter solutions.
            </p>

            <p className={`text-xl md:text-2xl leading-relaxed ${colors.textSecondary}`}>
              I specialize in{" "}
              <span className="font-bold text-orange-500">Next.js</span> and the
              <span className="font-bold text-orange-500">
                {" "}MERN stack
              </span>
              , creating products with a focus on
              <span className="font-bold text-orange-500">
                {" "}clean code, performance, and exceptional user experience
              </span>.
            </p>

            <p className={`text-xl md:text-2xl leading-relaxed ${colors.textSecondary}`}>
              My goal is to transform ideas into{" "}
              <span className="font-bold text-orange-500">
                real, high-quality solutions
              </span>{" "}
              that make an impact.
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Skills */}
        <motion.div
          className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 md:mt-0 justify-items-center"
          variants={item}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`flex w-full max-w-xs sm:max-w-sm items-center gap-4 p-5 rounded-2xl shadow-lg ${colors.card} cursor-pointer transition-all hover:shadow-2xl`}
            >
              <div
                className={`p-4 rounded-full ${colors.iconBg} flex items-center justify-center text-white`}
              >
                {skill.icon}
              </div>
              <span
                className={`font-semibold ${colors.textPrimary} text-lg break-words`}
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;