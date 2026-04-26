import { motion } from "framer-motion";

const timelineData = [
  {
    title: "Bachelor of Engineering (CSE)",
    org: "Your College Name",
    duration: "2021 – 2025",
    desc: "Built strong foundation in Data Structures, DBMS, and Software Development.",
    milestones: [
      "Presented research paper at IEEE Conference",
      "Worked on Machine Learning feature selection project",
    ],
  },
  {
    title: "System Engineer Trainee",
    org: "Infosys",
    duration: "Dec 2025 – Present",
    desc: "Trained in Java, SQL, and MERN stack.",
    milestones: [
      "Developed WealthWise (budget tracking app)",
      "Implemented JWT authentication & Redux",
    ],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="p-10 max-w-5xl mx-auto">
      
      <h2 className="text-3xl font-bold text-center mb-12">
        My Journey
      </h2>

      <div className="relative">

        {/* Glow vertical line */}
        <div className="absolute left-3 top-0 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-transparent"></div>

        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 ml-10 relative"
          >

            {/* Dot */}
            <span className="absolute -left-7 top-2 w-5 h-5 bg-blue-500 rounded-full border-4 border-black"></span>

            {/* Card */}
            <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-lg hover:scale-[1.02] transition">
              
              {/* Header */}
              <div className="flex justify-between items-center flex-wrap">
                <h3 className="text-xl font-semibold text-blue-400">
                  {item.title}
                </h3>

                <span className="text-sm text-gray-400">
                  {item.duration}
                </span>
              </div>

              {/* Organization */}
              <p className="text-sm text-gray-400 mt-1">
                {item.org}
              </p>

              {/* Description */}
              <p className="mt-3 text-gray-300">
                {item.desc}
              </p>

              {/* 🔥 Milestones */}
              <div className="mt-4 flex flex-wrap gap-2">
                {item.milestones.map((m, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 hover:bg-blue-500/30 transition"
                  >
                    ⭐ {m}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}