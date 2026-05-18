import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaBrain, FaChartLine, FaHospital } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "AI Career Guidance System",
      desc: "AI-powered platform for job recommendations, resume parsing, and personalized career roadmaps for students.",
      icon: <FaBrain />,
      tech: ["React", "Node.js", "MongoDB", "Machine Learning"],
      live: "#",
      github: "#",
    },
    {
      title: "Trading Risk Management System",
      desc: "Automated trading dashboard with risk control, trade execution logic, and real-time market analysis.",
      icon: <FaChartLine />,
      tech: ["React", "Django", "APIs", "Trading Logic"],
      live: "#",
      github: "#",
    },
    {
      title: "Hospigram Healthcare Platform",
      desc: "Healthcare booking platform for hospitals, labs, X-rays, and diagnostics with real-time scheduling.",
      icon: <FaHospital />,
      tech: ["React", "Node.js", "MongoDB", "UI/UX"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="relative w-full py-28 bg-gray-50 overflow-hidden"
    >
      {/* BACKGROUND DECOR */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 w-full px-6 md:px-16">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block mb-4 px-5 py-2 border border-emerald-500 text-emerald-600 font-semibold tracking-widest">
            PROJECTS
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Selected Work & Case Studies
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            A showcase of real-world applications focused on scalability,
            performance, and user-centric design.
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all p-8 flex flex-col"
            >
              {/* ICON */}
              <div className="text-emerald-600 text-4xl mb-6">
                {project.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 leading-relaxed flex-grow">
                {project.desc}
              </p>

              {/* TECH STACK */}
              <div className="mt-6 flex flex-wrap gap-3">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-sm font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* ACTIONS */}
              <div className="mt-8 flex gap-6">
                <a
                  href={project.live}
                  className="flex items-center gap-2 text-emerald-600 font-semibold hover:underline"
                >
                  Live Demo <FaExternalLinkAlt />
                </a>

                <a
                  href={project.github}
                  className="flex items-center gap-2 text-gray-700 font-semibold hover:underline"
                >
                  GitHub <FaGithub />
                </a>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
