import { motion } from "framer-motion";
import { GraduationCap, Code, Rocket } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="size-6 text-blue-400" />,
      title: "Education",
      desc: "Computer Science graduate possessing a strong academic foundation in algorithms, systems, and software engineering principles.",
    },
    {
      icon: <Code className="size-6 text-indigo-400" />,
      title: "Full Stack Development",
      desc: "Skilled in building complete applications, connecting modern frontend user interfaces with robust backend APIs and database layers.",
    },
    {
      icon: <Rocket className="size-6 text-purple-400" />,
      title: "Passion & Drive",
      desc: "Dedicated to continuous learning, building clean and maintainable code, and solving complex real-world problems with scalable technology.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0f0f11]/40 border-y border-zinc-900/50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-poppins">
            About Me
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Text Description */}
          <div className="lg:col-span-3 space-y-6 text-zinc-400 leading-relaxed text-lg font-inter">
            <p>
              Hello! I'm <strong className="text-white font-medium">Ram Ashish Yadav</strong>, a passionate Computer Science graduate dedicated to crafting premium, performant, and responsive web applications.
            </p>
            <p>
              My journey in software development is centered around mastering the Full Stack ecosystem, with a deep focus on the MERN (MongoDB, Express.js, React, Node.js) stack. I enjoy turning complex challenges into simple, elegant digital experiences.
            </p>
            <p>
              I focus on writing clean, scalable code and collaborating on systems that provide exceptional user experiences. Whether it's optimization, API architectural design, or layout styling, I approach every project with detail and care.
            </p>
          </div>

          {/* Cards Panel */}
          <div className="lg:col-span-2 space-y-6">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 flex gap-4 hover:border-zinc-700/60 transition-all duration-300 shadow-md"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="p-3 bg-zinc-950 rounded-lg flex items-center justify-center h-fit border border-zinc-800/40">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-1 font-poppins">
                    {card.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
