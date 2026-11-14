import { motion } from "framer-motion";
import { Award, BookOpen, Calendar, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#121214]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-poppins">
            Education
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
        </div>

        {/* Education Card Container */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/60 transition-all duration-300 relative shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Gradient accent top-bar */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-2xl" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                  Bachelor of Technology
                </span>
                <h3 className="text-white font-bold text-2xl mt-3 font-poppins">
                  Computer Science & Engineering
                </h3>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-zinc-400 text-sm">
                <span className="flex items-center gap-1.5 font-medium">
                  <Calendar className="size-4 text-zinc-500" />
                  Graduated
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4 text-zinc-500" />
                  India
                </span>
              </div>
            </div>

            <p className="text-zinc-400 text-base leading-relaxed mb-6 font-inter">
              Acquired comprehensive expertise in software design, web architectures, algorithms, data structures, and database management. Actively engaged in building personal and group full-stack web applications, applying theoretical principles to production-ready software solutions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-zinc-800/60">
              {/* Highlight 1 */}
              <div className="flex gap-3">
                <div className="p-2.5 bg-zinc-950 rounded-xl h-fit border border-zinc-800/40">
                  <Award className="size-5 text-yellow-500" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1 font-poppins">
                    Academic Focus
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed font-inter">
                    Web Technologies, Object-Oriented Programming, Database Management Systems, Software Engineering.
                  </p>
                </div>
              </div>

              {/* Highlight 2 */}
              <div className="flex gap-3">
                <div className="p-2.5 bg-zinc-950 rounded-xl h-fit border border-zinc-800/40">
                  <BookOpen className="size-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1 font-poppins">
                    Practical Development
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed font-inter">
                    Built responsive react sites, RESTful APIs, JWT token security schemes, and real-time socket interfaces.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
