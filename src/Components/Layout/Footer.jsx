import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* ================= MAIN FOOTER ================= */}
      <div className="w-full px-6 lg:px-20 py-14 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-extrabold text-emerald-500 mb-4">
            Yatendra Singh
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Software Developer & Full Stack Engineer focused on building
            scalable web platforms, intelligent systems, and modern digital
            products with clean architecture.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#home" className="hover:text-emerald-400">Home</a></li>
            <li><a href="#about" className="hover:text-emerald-400">About</a></li>
            <li><a href="#skills" className="hover:text-emerald-400">Skills</a></li>
            <li><a href="#projects" className="hover:text-emerald-400">Projects</a></li>
            <li><a href="#contact" className="hover:text-emerald-400">Contact</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-emerald-400" />
              <a
                href="mailto:yaten2424@gmail.com"
                className="hover:text-emerald-400"
              >
                yaten2424@gmail.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-emerald-400" />
              <a
                href="tel:9258165838"
                className="hover:text-emerald-400"
              >
                9258165838
              </a>
            </li>

            {/* SOCIAL (OPTIONAL BUT PROFESSIONAL) */}
            <li className="flex gap-5 mt-4 text-xl">
              <a href="#" className="hover:text-emerald-400">
                <FaGithub />
              </a>
              <a href="#" className="hover:text-emerald-400">
                <FaLinkedin />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Yatendra Singh. All rights reserved.
      </div>
    </footer>
  );
}
