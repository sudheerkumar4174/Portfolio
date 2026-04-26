import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profileImg from "../assets/sudheerkumar.jpg";

export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6">

      {/* LEFT SIDE */}
      <div className="text-center md:text-left max-w-xl">

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Hi, I'm{" "}
          <span className="text-blue-400">Sudheer Kumar</span>
        </motion.h1>

        {/* Typing Animation */}
        <div className="mt-4 text-xl text-gray-300">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              1500,
              "MERN Stack Developer",
              1500,
              "Machine Learning Enthusiast",
              1500,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* Infosys Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-5"
        >
          <div className="inline-block px-5 py-3 bg-white/5 border border-blue-400/30 rounded-xl backdrop-blur-md shadow-md">
            <p className="text-sm text-gray-300">
              💼 Currently working at{" "}
              <span className="text-blue-400 font-semibold">
                Infosys
              </span>{" "}
              as a{" "}
              <span className="text-purple-400 font-semibold">
                System Engineer
              </span>
            </p>

            <p className="text-xs text-gray-400 mt-1">
              React Developer • MERN Stack • Building scalable web applications
            </p>
          </div>
        </motion.div>

        {/* Resume Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6"
        >
          <a
            href="/sudheerresume.pdf"
            download
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg"
          >
            Download Resume
          </a>
        </motion.div>

      </div>

      {/* RIGHT SIDE - PROFILE IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        {/* Glow (FIXED) */}
        <div className="absolute inset-0 pointer-events-none bg-blue-500 blur-3xl opacity-20 rounded-full"></div>

        <img
          src={profileImg}
          alt="Sudheer Kumar"
          className="w-64 h-64 object-cover rounded-full border-4 border-blue-400 shadow-xl hover:scale-105 transition"
        />
      </motion.div>

    </section>
  );
}