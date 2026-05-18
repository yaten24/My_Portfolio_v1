import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaBrain,
  FaChartLine,
  FaGraduationCap,
} from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="relative w-full py-28 bg-gray-50 overflow-hidden">

      {/* SUBTLE BACKGROUND SHAPE */}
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
            ABOUT ME
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Passionate Developer <br className="hidden md:block" />
            Building Real-World Solutions
          </h2>
        </motion.div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              I’m a <span className="font-semibold text-gray-900">Computer Science student</span> 
              and <span className="font-semibold text-gray-900">Full Stack Developer</span> with
              a strong interest in building scalable web applications, intelligent
              trading systems, and AI-powered platforms.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              I enjoy turning complex problems into simple, elegant solutions.
              My focus is on clean architecture, performance optimization,
              and creating products that deliver real value to users.
            </p>

            {/* HIGHLIGHTS */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <FaGraduationCap className="text-emerald-600 text-2xl" />
                <span className="font-semibold text-gray-800">
                  Computer Science Background
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaChartLine className="text-emerald-600 text-2xl" />
                <span className="font-semibold text-gray-800">
                  Trading & Financial Systems
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaBrain className="text-emerald-600 text-2xl" />
                <span className="font-semibold text-gray-800">
                  AI-Driven Applications
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaReact className="text-emerald-600 text-2xl" />
                <span className="font-semibold text-gray-800">
                  Modern Frontend Development
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT STATS / SKILLS */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {/* CARD */}
            <div className="bg-white p-6 shadow-lg border border-gray-100">
              <FaReact className="text-emerald-600 text-3xl mb-3" />
              <h4 className="text-xl font-bold text-gray-900">Frontend</h4>
              <p className="text-gray-600 mt-2">
                React, Tailwind CSS, Framer Motion
              </p>
            </div>

            <div className="bg-white p-6 shadow-lg border border-gray-100">
              <FaNodeJs className="text-emerald-600 text-3xl mb-3" />
              <h4 className="text-xl font-bold text-gray-900">Backend</h4>
              <p className="text-gray-600 mt-2">
                Node.js, Express, Django
              </p>
            </div>

            <div className="bg-white p-6 shadow-lg border border-gray-100">
              <FaDatabase className="text-emerald-600 text-3xl mb-3" />
              <h4 className="text-xl font-bold text-gray-900">Databases</h4>
              <p className="text-gray-600 mt-2">
                MongoDB, SQL
              </p>
            </div>

            <div className="bg-white p-6 shadow-lg border border-gray-100">
              <FaBrain className="text-emerald-600 text-3xl mb-3" />
              <h4 className="text-xl font-bold text-gray-900">AI & Logic</h4>
              <p className="text-gray-600 mt-2">
                ML Models, Data Analysis
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
