import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full min-h-screen bg-gray-50 overflow-hidden flex items-center"
    >
      {/* BACKGROUND DECOR */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40"></div>

      {/* FULL WIDTH WRAPPER */}
      <div className="relative z-10 w-full px-6 sm:px-12 md:px-24">

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE – CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="inline-block mb-4 px-6 py-2 border border-emerald-500 text-emerald-600 font-semibold tracking-widest">
              CONTACT
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Let’s Build Something <br className="hidden sm:block" />
              Great Together
            </h2>

            <p className="mt-6 text-lg text-gray-600">
              Have a project idea, collaboration proposal, or opportunity?
              Drop a message — I’ll get back to you as soon as possible.
            </p>

            {/* CONTACT DETAILS */}
            <div className="mt-12 space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white text-lg">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-lg font-semibold text-gray-900">
                    yaten2404@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white text-lg">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-lg font-semibold text-gray-900">
                    +91 9258165838
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white text-lg">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-lg font-semibold text-gray-900">
                    India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE – FORM */}
          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-100 shadow-2xl p-10 md:p-12 space-y-6 w-full max-w-xl mx-auto"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell me about your project or idea..."
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-emerald-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-emerald-600 text-white text-lg font-semibold hover:bg-emerald-500 transition-all shadow-xl"
            >
              Send Message <FaPaperPlane />
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
