import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaPython,
  FaGitAlt,
  FaBrain,
} from "react-icons/fa";

export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      icon: <FaReact />,
      skills: ["React.js", "Tailwind CSS", "JavaScript", "Framer Motion"],
    },
    {
      title: "Backend",
      icon: <FaNodeJs />,
      skills: ["Node.js", "Express.js", "Django", "REST APIs"],
    },
    {
      title: "Database",
      icon: <FaDatabase />,
      skills: ["MongoDB", "SQL"],
    },
    {
      title: "Programming",
      icon: <FaPython />,
      skills: ["Python", "JavaScript"],
    },
    {
      title: "Tools",
      icon: <FaGitAlt />,
      skills: ["Git", "GitHub", "Postman"],
    },
    {
      title: "AI & Logic",
      icon: <FaBrain />,
      skills: ["Machine Learning", "Data Analysis"],
    },
  ];

  return (
    <section
      id="skills"
      className="relative w-full py-20 md:py-28 bg-white overflow-hidden"
    >
      {/* BACKGROUND DECOR */}
      <div className="absolute -top-24 -right-24 w-72 md:w-80 h-72 md:h-80 bg-emerald-100 blur-3xl opacity-40" />
      <div className="absolute -bottom-24 -left-24 w-72 md:w-80 h-72 md:h-80 bg-teal-100 blur-3xl opacity-40" />

      <div className="relative z-10 w-full px-4 sm:px-6 md:px-16">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <span className="inline-block mb-4 px-4 py-2 border border-emerald-500 text-emerald-600 font-semibold tracking-widest text-sm">
            SKILLS
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900">
            Technologies & Expertise
          </h2>

          <p className="mt-4 md:mt-6 text-base sm:text-lg text-gray-600">
            A modern tech stack focused on performance, scalability, and
            real-world problem solving.
          </p>
        </motion.div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all p-4 sm:p-5 md:p-6"
            >
              {/* ICON + TITLE */}
              <div className="flex items-center gap-3 mb-4">
                <div className="text-emerald-600 text-2xl sm:text-3xl">
                  {group.icon}
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-gray-900">
                  {group.title}
                </h3>
              </div>

              {/* SKILLS LIST */}
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2 text-gray-700 text-xs sm:text-sm font-medium leading-snug"
                  >
                    <span className="mt-1 w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
                    <span className="break-words">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
