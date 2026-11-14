import { motion } from "framer-motion";
import { Monitor, Server, Database, Settings } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Monitor className="size-5 text-blue-400" />,
      glowColor: "group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Redux", "Tailwind CSS", "TypeScript", "Vite"],
    },
    {
      title: "Backend Development",
      icon: <Server className="size-5 text-indigo-400" />,
      glowColor: "group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
      skills: ["Node.js", "Express.js", "REST API", "JWT Authentication"],
    },
    {
      title: "Databases",
      icon: <Database className="size-5 text-emerald-400" />,
      glowColor: "group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "Tools & DevOps",
      icon: <Settings className="size-5 text-purple-400" />,
      glowColor: "group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
      skills: ["Git", "GitHub", "Postman", "Vercel", "Render", "Docker"],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-[#121214] relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-poppins">
            Skills & Expertise
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              className={`p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/60 transition-all duration-300 group ${category.glowColor}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-zinc-950 rounded-xl border border-zinc-800/60">
                  {category.icon}
                </div>
                <h3 className="text-white font-semibold text-lg font-poppins">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 bg-zinc-950 border border-zinc-800/50 hover:border-zinc-700/60 text-zinc-300 text-sm font-medium rounded-xl transition-all duration-200 cursor-default hover:text-white hover:bg-zinc-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
