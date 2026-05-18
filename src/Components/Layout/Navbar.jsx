import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaHome,
  FaUser,
  FaTools,
  FaProjectDiagram,
  FaBriefcase,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaBrain,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";

export default function Navbar() {
  const [showMega, setShowMega] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  const navLinks = [
    { name: "Home", icon: <FaHome />, link: "#home" },
    { name: "About", icon: <FaUser />, link: "#about" },
    { name: "Skills", icon: <FaTools />, link: "#skills" },
    { name: "Projects", icon: <FaProjectDiagram />, link: "#projects" },
    { name: "Experience", icon: <FaBriefcase />, link: "#experience" },
    { name: "Contact", icon: <FaEnvelope />, link: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      {/* ================= MAIN BAR ================= */}
      <div className="w-full px-6 lg:px-14 py-5 flex items-center justify-between border-b border-slate-200">
        {/* BRAND */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-extrabold text-xl lg:text-2xl text-emerald-800"
        >
          Yatendra Singh
        </motion.h1>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-12 font-semibold text-[17px] text-slate-700">
          {navLinks.map((item) => (
            <div
              key={item.name}
              className="relative flex items-center gap-2"
              onMouseEnter={() => {
                setActive(item.name);
                if (item.name === "Skills") setShowMega(true);
              }}
              onMouseLeave={() => {
                setActive("");
                if (item.name === "Skills") setShowMega(false);
              }}
            >
              <a
                href={item.link}
                className="flex items-center gap-2 hover:text-emerald-800"
              >
                {item.icon} {item.name}
              </a>

              <AnimatePresence>
                {active === item.name && (
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    exit={{ width: 0 }}
                    className="absolute left-1/2 -bottom-3 h-[3px] -translate-x-1/2 bg-emerald-600 rounded-full"
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* DESKTOP CONTACT INFO */}
        <div className="hidden lg:flex items-center gap-6 font-semibold text-sm text-emerald-800">
          <a
            href="mailto:yaten2424@gmail.com"
            className="flex items-center gap-2 hover:text-emerald-600 transition"
          >
            <FaEnvelope />
            yaten2424@gmail.com
          </a>

          <a
            href="tel:9258165838"
            className="flex items-center gap-2 hover:text-emerald-600 transition"
          >
            <FaPhoneAlt />
            9258165838
          </a>
        </div>

        {/* HAMBURGER (MOBILE) */}
        <button
          className="lg:hidden text-2xl text-emerald-800"
          onClick={() => setMobileOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* ================= DESKTOP MEGA MENU ================= */}
      <AnimatePresence>
        {showMega && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute top-full left-0 w-full bg-white border-t shadow-xl hidden lg:block"
          >
            <div className="px-24 py-14 grid grid-cols-4 gap-14">
              <Mega
                title="Frontend"
                icon={<FaReact />}
                items={["React.js", "Tailwind", "Framer Motion", "UI / UX"]}
              />
              <Mega
                title="Backend"
                icon={<FaNodeJs />}
                items={["Node.js", "Express", "Django", "REST APIs"]}
              />
              <Mega
                title="Databases"
                icon={<FaDatabase />}
                items={["MongoDB", "Mongoose", "SQL"]}
              />
              <Mega
                title="Domains"
                icon={<FaBrain />}
                items={["AI Systems", "Trading Apps", "Healthcare", "EdTech"]}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-emerald-800">Menu</h2>
              <button onClick={() => setMobileOpen(false)} className="text-2xl">
                <FaTimes />
              </button>
            </div>

            <div className="space-y-6 font-semibold text-slate-700">
              {navLinks.map((item) =>
                item.name === "Skills" ? (
                  <div key={item.name}>
                    <button
                      onClick={() => setSkillsOpen(!skillsOpen)}
                      className="flex items-center justify-between w-full"
                    >
                      <span className="flex items-center gap-2">
                        {item.icon} Skills
                      </span>
                      <FaChevronDown
                        className={`transition ${
                          skillsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {skillsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="pl-6 mt-4 space-y-2 text-sm"
                        >
                          <p>React • Tailwind • Node • MongoDB</p>
                          <p>AI • Trading • EdTech</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.link}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2"
                  >
                    {item.icon} {item.name}
                  </a>
                )
              )}
            </div>

            <div className="mt-10 space-y-4">
              <a href="tel:9258165838" className="flex gap-3 items-center">
                <FaPhoneAlt /> 9258165838
              </a>
              <a
                href="mailto:yaten2424@gmail.com"
                className="flex gap-3 items-center"
              >
                <FaEnvelope /> yaten2424@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

const Mega = ({ title, icon, items }) => (
  <div>
    <h3 className="font-bold text-lg text-emerald-800 mb-5 flex items-center gap-2">
      {icon} {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="hover:underline">
          {item}
        </li>
      ))}
    </ul>
  </div>
);
