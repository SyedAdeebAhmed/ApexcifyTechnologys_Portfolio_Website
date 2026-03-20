import { motion } from "framer-motion";
import { Code, Cpu, Database, Terminal, GitBranch, Users, Puzzle } from "lucide-react";

const Skills = ({ darkMode }) => {
  const lightColors = {
    bg: "bg-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    card: "bg-orange-50 shadow-orange-200",
    progressBg: "bg-gray-200",
    progressFill: "bg-orange-500",
    iconBg: "bg-gradient-to-tr from-orange-400 to-amber-300",
    topShade: "bg-gradient-to-b from-gray-300/30 to-transparent",
  };

  const darkColors = {
    bg: "bg-gray-900",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    card: "bg-gray-800 shadow-black",
    progressBg: "bg-gray-700",
    progressFill: "bg-orange-400",
    iconBg: "bg-gradient-to-tr from-orange-500 to-amber-400",
    topShade: "bg-gradient-to-b from-gray-800/60 to-transparent",
  };

  const colors = darkMode ? darkColors : lightColors;

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
  const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  const skills = [
    { name: "Python", icon: <Code size={24} />, proficiency: 95 },
    { name: "Java", icon: <Code size={24} />, proficiency: 90 },
    { name: "Object-Oriented Programming", icon: <Puzzle size={24} />, proficiency: 92 },
    { name: "JavaScript", icon: <Code size={24} />, proficiency: 90 },
    { name: "Data Structures & Algorithms", icon: <Puzzle size={24} />, proficiency: 92 },
    { name: "Database Management", icon: <Database size={24} />, proficiency: 88 },
    { name: "RESTful APIs & Backend", icon: <Terminal size={24} />, proficiency: 90 },
    { name: "Version Control (Git)", icon: <GitBranch size={24} />, proficiency: 95 },
    { name: "System Design", icon: <Cpu size={24} />, proficiency: 85 },
    { name: "Team Collaboration", icon: <Users size={24} />, proficiency: 88 },
  ];

  return (
    <section id="skills" className={`${colors.bg} relative py-24 px-6 md:px-12`}>
      {/* Top Shade */}
      <div className={`absolute top-0 left-0 w-full h-12 ${colors.topShade}`} />

      <motion.div
        className="max-w-6xl mx-auto flex flex-col items-center relative z-10"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2
          variants={item}
          className={`text-4xl md:text-5xl font-extrabold mb-12 text-center ${colors.textPrimary}`}
        >
          My Skills
        </motion.h2>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full" variants={container}>
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`p-6 rounded-2xl shadow-md cursor-pointer transition-all hover:shadow-xl ${colors.card}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-4 rounded-full ${colors.iconBg} flex items-center justify-center text-white`}>
                  {skill.icon}
                </div>
                <h3 className={`text-lg font-semibold ${colors.textPrimary}`}>{skill.name}</h3>
              </div>

              {/* Proficiency bar */}
              <div className={`w-full h-3 rounded-full ${colors.progressBg}`}>
                <motion.div
                  className={`h-3 rounded-full ${colors.progressFill}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <p className={`text-sm mt-1 text-right ${colors.textSecondary}`}>
                {skill.proficiency}%
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;