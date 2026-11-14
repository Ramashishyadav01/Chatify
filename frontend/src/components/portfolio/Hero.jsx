import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, delay: 0.1 },
    },
  };

  const handleDownloadResume = () => {
    // Generate a mock resume file download for demonstration
    const link = document.createElement("a");
    link.href = "#";
    link.setAttribute("download", "Ram_Ashish_Yadav_Resume.pdf");
    // Just alert or provide a visual feedback since it is a static mockup
    alert("Resume download started! (Demo Mode)");
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24"
    >
      {/* Decorative background grid and ambient glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f0e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f0e_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center w-full relative z-10 py-12">
        
        {/* Left Column: Image */}
        <motion.div
          className="flex justify-center order-1 md:order-none"
          initial="hidden"
          animate="visible"
          variants={imageVariants}
        >
          <div className="relative group">
            {/* Glowing border element */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 blur-md opacity-75 group-hover:opacity-100 group-hover:blur-xl transition duration-500 scale-102" />
            
            {/* Profile Image Wrapper */}
            <div className="relative size-64 md:size-80 rounded-full overflow-hidden border-2 border-blue-500/30 bg-zinc-950 flex items-center justify-center p-1.5 transition-transform duration-500 group-hover:scale-[1.02]">
              <img
                src="/images/avatar.jpg"
                alt="Ram Ashish Yadav"
                className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-500"
                onError={(e) => {
                  // Fallback if image doesn't load
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400";
                }}
              />
            </div>
            
            {/* Tiny accent badge */}
            <div className="absolute -bottom-2 -right-2 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-zinc-300">Available for hire</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Info */}
        <motion.div
          className="flex flex-col space-y-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <span className="text-blue-400 font-medium tracking-wider text-sm uppercase px-3 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/20">
              Hi, I'm a
            </span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-poppins"
            variants={itemVariants}
          >
            Ram Ashish Yadav
          </motion.h1>
          
          <motion.h2
            className="text-xl sm:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-poppins"
            variants={itemVariants}
          >
            Full Stack Developer | MERN Stack Developer
          </motion.h2>
          
          <motion.p
            className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg font-inter"
            variants={itemVariants}
          >
            Computer Science graduate passionate about building scalable, responsive and user-friendly web applications using modern technologies.
          </motion.p>

          {/* Social Icons & Buttons */}
          <motion.div className="flex flex-wrap gap-4 pt-2" variants={itemVariants}>
            <button
              onClick={handleDownloadResume}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 flex items-center gap-2 shadow-[0_4px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.5)]"
            >
              Download Resume
              <ArrowUpRight className="size-4" />
            </button>
            
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 text-zinc-300 hover:text-white font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div className="flex items-center gap-6 pt-4" variants={itemVariants}>
            <a
              href="https://github.com/Ramashishyadav01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-1"
              title="GitHub"
            >
              <Github className="size-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-1"
              title="LinkedIn"
            >
              <Linkedin className="size-6" />
            </a>
            <a
              href="mailto:ramashish@example.com"
              className="text-zinc-500 hover:text-white transition-colors p-1"
              title="Email"
            >
              <Mail className="size-6" />
            </a>
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
}
