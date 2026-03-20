import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import aitutorimg from "../assets/ai-tutor.png"
import portfolioimg from "../assets/portfolio.png"
import todolistimg from "../assets/todo-list.png"

const Projects = ({ darkMode }) => {
  const lightColors = {
    bg: "bg-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    cardShadow: "shadow-lg",
    buttonBg: "bg-orange-500",
    buttonText: "text-white",
    tagBg: "bg-orange-100",
    tagText: "text-orange-700",
    topShade: "bg-gradient-to-b from-gray-300/30 to-transparent",
  };

  const darkColors = {
    bg: "bg-gray-900",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    cardShadow: "shadow-lg",
    buttonBg: "bg-orange-500",
    buttonText: "text-white",
    tagBg: "bg-orange-700/30",
    tagText: "text-orange-300",
    topShade: "bg-gradient-to-b from-gray-800/60 to-transparent",
  };

  const colors = darkMode ? darkColors : lightColors;

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
  const item = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  const projects = [
    {
      name: "AI Tutor",
      summary: "An AI-powered tutor web app that helps users learn programming concepts interactively.",
      image: aitutorimg,
      tech: ["React", "Node.js", "Express", "MongoDB", "AI/ML"],
      liveLink: "https://ai-tutor-h7b1.vercel.app/",
      githubLink: "https://github.com/SyedAdeebAhmed/AI_Tutor.git",
    },
    {
      name: "Portfolio Website",
      summary: "A personal portfolio website showcasing projects and skills with modern design.",
      image: portfolioimg,
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      liveLink: "https://yourportfolio.com",
      githubLink: "https://github.com/username/portfolio",
    },
    {
      name: "Todo List",
      summary: "A task management app that allows users to create, update, and delete tasks efficiently.",
      image: todolistimg,
      tech: ["React", "Node.js", "Express", "MongoDB"],
      liveLink: "https://todo-list-app-sigma-fawn.vercel.app/",
      githubLink: "https://github.com/SyedAdeebAhmed/Todo-List-App.git",
    },
  ];

  return (
    <section id="projects" className={`${colors.bg} relative py-24 px-6 md:px-12`}>
      {/* Top Shade to separate from Skills section */}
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
          className={`text-4xl md:text-5xl font-extrabold mb-16 text-center ${colors.textPrimary}`}
        >
          My Projects
        </motion.h2>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full" variants={container}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className={`relative rounded-2xl overflow-hidden cursor-default ${colors.cardShadow}`}
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-64 object-cover"
              />

              {/* Always Visible Content */}
              <div className="p-6 flex flex-col">
                <h3 className={`text-xl font-bold mb-2 ${colors.textPrimary}`}>{project.name}</h3>
                <p className={`text-sm mb-3 ${colors.textSecondary}`}>{project.summary}</p>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-2 py-1 text-xs rounded-full font-medium ${colors.tagBg} ${colors.tagText}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${colors.buttonBg} ${colors.buttonText} hover:scale-105 transition`}
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold border ${colors.textPrimary} hover:scale-105 transition`}
                  >
                    GitHub <Github size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;