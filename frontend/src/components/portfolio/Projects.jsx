import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const projectsList = [
    {
      title: "Fit-Journey",
      desc: "A premium fitness tracker featuring customizable workout logs, visual performance charts, calorie tracking, and goal planning widgets. Built for gym enthusiasts to structure their health goals.",
      image: "/images/project_fit_journey.jpg",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "React Router"],
      github: "https://github.com/Ramashishyadav01/fit-journey",
      demo: "https://fit-journey-demo.vercel.app",
    },
    {
      title: "E-Shop Full Stack E-commerce",
      desc: "An enterprise-grade electronic store platform. Features a modern storefront, advanced filtering, full shopping cart mechanics, a custom back-office dashboard, and secure Stripe checkout.",
      image: "/images/project_eshop.jpg",
      tags: ["Spring Boot", "React", "Redux", "MySQL", "Stripe", "JWT"],
      github: "https://github.com/Ramashishyadav01/e-shop",
      demo: "https://e-shop-demo.render.com",
    },
    {
      title: "Real-Time Chat Application",
      desc: "A feature-rich chat platform built with audio/video calls, contact search, typing indicators, and sound alerts. Recruiter note: Try the live demo to run this application instantly!",
      image: "/images/project_chatify.jpg",
      tags: ["React", "Node.js", "Express.js", "Socket.io", "MongoDB"],
      github: "https://github.com/Ramashishyadav01/chatify",
      demo: "/chat", // Links to the subpath on the same origin!
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#0f0f11]/40 border-y border-zinc-900/50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-poppins">
            Featured Projects
          </h2>
          <p className="text-zinc-500 mt-2 text-sm max-w-md">
            A curated showcase of recent full-stack applications and projects.
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, idx) => (
            <motion.div
              key={idx}
              className="group flex flex-col h-full rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700/60 overflow-hidden hover:shadow-[0_10px_30px_rgba(59,130,246,0.05)] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {/* Project Image Container */}
              <div className="relative aspect-video overflow-hidden bg-zinc-950 border-b border-zinc-800/60">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-[0.85] group-hover:brightness-100"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-blue-400 transition-colors font-poppins">
                  {project.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1 font-inter">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 bg-zinc-950 border border-zinc-800 text-[11px] font-medium tracking-wide text-zinc-400 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-950 text-zinc-300 hover:text-white transition-colors"
                  >
                    <Github className="size-4" />
                    Code
                  </a>
                  
                  <a
                    href={project.demo}
                    target={project.demo.startsWith("/") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300"
                  >
                    <ExternalLink className="size-4" />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
