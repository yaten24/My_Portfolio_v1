import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaArrowRight,
  FaDownload,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaChartLine,
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const roles = [
  "Software Developer",
  "Full Stack Engineer",
  "Algorithmic Trader",
  "Tech Entrepreneur",
];

const socials = [
  { icon: <FaLinkedinIn />, link: "https://linkedin.com" },
  { icon: <FaGithub />, link: "https://github.com" },
  { icon: <FaTwitter />, link: "https://twitter.com" },
  { icon: <FaInstagram />, link: "https://instagram.com" },
];

const HeroSection = () => {
  /* ===============================
     RESPONSIVE CHECK
  =============================== */
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ===============================
     PARALLAX (DESKTOP ONLY)
  =============================== */
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], ["0%", "15%"]);

  /* ===============================
     CURSOR TRACKING (DESKTOP ONLY)
  =============================== */
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (isMobile) return;

    const move = (e) => {
      setCursor({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [isMobile]);

  /* ===============================
     TYPING ANIMATION
  =============================== */
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      setText(currentRole.slice(0, charIndex + 1));
      setCharIndex(charIndex + 1);

      if (charIndex === currentRole.length) {
        setTimeout(() => {
          setCharIndex(0);
          setText("");
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1200);
      }
    }, 70);

    return () => clearTimeout(timeout);
  }, [charIndex, roleIndex]);

  return (
    <section className="relative w-full min-h-[100svh] flex items-center overflow-hidden bg-white">
      {/* ================= BACKGROUND (DESKTOP ONLY) ================= */}
      {!isMobile && (
        <motion.div
          style={{
            y: yBg,
            backgroundImage: "url('/Images/Portfolio_Hero.jpg')",
            backgroundSize: "95%",
          }}
          className="absolute inset-0 bg-center bg-no-repeat"
        />
      )}

      {/* ================= CURSOR LIGHT (DESKTOP ONLY) ================= */}
      {!isMobile && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(
                600px circle at ${cursor.x}% ${cursor.y}%,
                rgba(16,185,129,0.15),
                transparent 45%
              )
            `,
          }}
        />
      )}

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 w-full px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block mb-5 px-5 py-2 border border-emerald-500 text-emerald-600 font-semibold tracking-widest text-sm">
              PERSONAL BRAND • PORTFOLIO
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight">
              Hi, I’m{" "}
              <span className="block bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                Yatendra Singh
              </span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-gray-800">
              {text}
              <span className="ml-1 animate-pulse">|</span>
            </p>

            {/* ===== SOCIAL LINKS (MOBILE + DESKTOP) ===== */}
            <div className="mt-6 flex justify-center lg:justify-start gap-4">
              {socials.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center border border-gray-300 text-gray-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              I build{" "}
              <span className="font-semibold text-gray-900">
                scalable web platforms
              </span>
              , intelligent trading systems, and modern digital products with
              performance-first architecture.
            </p>

            <div className="mt-8 flex justify-center lg:justify-start gap-6 text-emerald-600 text-2xl">
              <FaReact />
              <FaNodeJs />
              <FaDatabase />
              <FaChartLine />
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-all shadow-xl">
                View My Work <FaArrowRight />
              </button>

              <button className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all">
                Download CV <FaDownload />
              </button>
            </div>
          </motion.div>

          <div className="hidden lg:block" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

export default HeroSection;
