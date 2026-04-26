import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 p-10 text-center">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Contact
      </motion.h2>

      <p className="mt-4 text-gray-300">
        Open to opportunities and collaborations 🚀
      </p>

      {/* Email */}
      <div className="mt-6">
        <a
          href="mailto:yourmail@gmail.com"
          className="text-blue-400 hover:underline flex justify-center items-center gap-2"
        >
          <FaEnvelope />
          sudheerkumar4174@gmail.com
        </a>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-8 mt-6 text-2xl">

        <a
          href="https://github.com/sudheerkumar4174"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition cursor-pointer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/sai-sudheer-kumar-2838b3286/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition cursor-pointer"
        >
          <FaLinkedin />
        </a>

      </div>

       

    </section>
  );
}