import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="p-10 max-w-4xl mx-auto">

      <motion.h2
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-3xl font-bold"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-6 text-gray-300 leading-relaxed"
      >
        I started my journey in Computer Science with a strong curiosity for how systems work behind the scenes. 
        During my engineering, I explored core concepts like Data Structures, DBMS, and Software Engineering, 
        which laid the foundation for building scalable applications.

        <br /><br />

        Over time, I transitioned into full-stack development, where I enjoy designing and developing complete 
        applications using the MERN stack. During my training at Infosys, I built <span className="text-blue-400 font-semibold">WealthWise</span>, 
        a full-stack budget management system that allows users to track expenses, manage budgets, and receive real-time alerts 
        with secure authentication.

        <br /><br />

        Alongside development, I have a strong interest in Machine Learning. I worked on research analyzing the impact 
        of feature selection techniques and explored deep learning through an ensemble-based road damage detection system 
        achieving high accuracy.

        <br /><br />

        Currently, I’m focused on building scalable web applications, improving system design skills, and continuously 
        learning modern technologies to create efficient and impactful solutions.
      </motion.p>

    </section>
  );
}