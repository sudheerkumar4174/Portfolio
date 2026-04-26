import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "JWT"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "Others",
    items: ["Python", "Java", "AWS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="p-10 max-w-6xl mx-auto">
      
      <h2 className="text-3xl font-bold text-center mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {skills.map((group, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-blue-400 transition group"
          >
            
            {/* Glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl"></div>

            {/* Category Title */}
            <h3 className="text-xl font-semibold text-blue-400 mb-4 relative z-10">
              {group.category}
            </h3>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 relative z-10">
              {group.items.map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 text-sm bg-black/40 border border-white/10 rounded-full text-gray-300 hover:bg-blue-500/20 hover:text-white transition cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}