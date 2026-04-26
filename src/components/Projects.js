import { motion } from "framer-motion";

const projects = [
  {
  title: "WealthWise (Web Application)",
  desc: "Built a full-stack budget management system enabling users to track daily expenses, set budgets, and receive real-time alerts using secure authentication and OTP verification.",
  tech: "React • Node.js • Express • MongoDB • JWT • OTP",
  github: "#", // add if available
  highlight: "Infosys Flagship Project • Dec 2025 – Apr 2026",
},
  {
    title: "Road Damage Detection (Ensemble DL)",
    desc: "Designed an ensemble deep learning system combining YOLOv8, R-CNN, and DETR to detect road damage with improved accuracy.",
    tech: "Computer Vision • Deep Learning • YOLOv8 • DETR",
    github:
      "https://github.com/sudheerkumar4174/Ensemble-Approach-for-Surface-Road-Damage-Detection-Using-Deep-Learning",
    highlight: "91% Accuracy",
  },
  {
    title: "Feature Selection Impact Analysis",
    desc: "Analyzed the impact of feature selection techniques on supervised and unsupervised ML models using the Spambase dataset.",
    tech: "Machine Learning • Gradient Boosting • K-Means",
    github:
      "https://github.com/sudheerkumar4174/Impact-Analysis-of-Feature-Selection-in-Supervised-and-Unsupervised-Methods",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="p-10">
      <h2 className="text-3xl font-bold text-center">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`group p-6 rounded-2xl backdrop-blur-lg border transition 
            ${
              i === 0
                ? "bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-400 shadow-lg"
                : "bg-white/5 border-white/10 hover:border-blue-400"
            }`}
          >
            {/* Title */}
            <h3 className="text-xl font-semibold text-blue-400 group-hover:text-white">
              {p.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-gray-300">
              {p.desc}
            </p>

            {/* Tech */}
            <p className="mt-2 text-sm text-purple-400">
              {p.tech}
            </p>

            {/* Highlight */}
            {p.highlight && (
              <div className="mt-3 inline-block px-3 py-1 text-xs bg-green-500/20 border border-green-400/30 rounded-full text-green-300">
                🚀 {p.highlight}
              </div>
            )}

            {/* GitHub */}
            <div className="mt-4">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-blue-400 hover:underline"
              >
                View on GitHub →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}