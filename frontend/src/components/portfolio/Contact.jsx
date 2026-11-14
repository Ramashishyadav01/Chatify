import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0f0f11]/40 relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-poppins">
            Get In Touch
          </h2>
          <p className="text-zinc-500 mt-2 text-sm max-w-md">
            Have a question or want to work together? Drop a message!
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Column: Direct info & socials */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-white font-semibold text-2xl font-poppins">
                Let's discuss your project
              </h3>
              <p className="text-zinc-400 leading-relaxed font-inter">
                I am always open to discussing new software development opportunities, web-app builds, or technical roles in engineering.
              </p>

              {/* Direct links */}
              <div className="space-y-4 pt-4">
                <a
                  href="mailto:ramashish@example.com"
                  className="flex items-center gap-4 group text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="size-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    <Mail className="size-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">Email</p>
                    <p className="text-sm font-medium font-inter">ramashish@example.com</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="size-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    <Linkedin className="size-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">LinkedIn</p>
                    <p className="text-sm font-medium font-inter">linkedin.com/in/ramashish</p>
                  </div>
                </a>

                <a
                  href="https://github.com/Ramashishyadav01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group text-zinc-400 hover:text-white transition-colors"
                >
                  <div className="size-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    <Github className="size-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wider">GitHub</p>
                    <p className="text-sm font-medium font-inter">github.com/Ramashishyadav01</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Subtle recruiter-friendly note */}
            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/20 text-xs text-zinc-500 leading-relaxed font-inter">
              <strong className="text-zinc-400 font-semibold block mb-1">Response time:</strong>
              Usually responds within 24 hours. Located in India (IST time zone), available for remote and relocation positions.
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 shadow-lg relative">
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {error && (
                      <div className="p-3 text-xs font-semibold rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                          Your Name <span className="text-blue-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/80 transition-colors text-sm"
                          required
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                          Your Email <span className="text-blue-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/80 transition-colors text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Subject input */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Collaboration proposal"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/80 transition-colors text-sm"
                      />
                    </div>

                    {/* Message input */}
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                        Message <span className="text-blue-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="How can I help you?"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/80 transition-colors text-sm resize-none"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="size-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    className="flex flex-col items-center justify-center text-center py-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 120 }}
                  >
                    <CheckCircle className="size-16 text-green-400 mb-4 animate-bounce" />
                    <h4 className="text-white font-bold text-xl mb-2 font-poppins">
                      Thank You!
                    </h4>
                    <p className="text-zinc-400 text-sm max-w-sm mb-6 font-inter">
                      Your message has been sent successfully. I will get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-6 py-2 border border-zinc-800 hover:border-zinc-700 rounded-lg text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
