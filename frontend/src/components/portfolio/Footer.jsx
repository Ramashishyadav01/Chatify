import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0b0d] border-t border-zinc-900/60 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: copyright */}
        <div className="text-zinc-500 text-sm font-inter">
          &copy; {currentYear} Ram Ashish Yadav. All rights reserved.
        </div>

        {/* Right: socials */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Ramashishyadav01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
            title="GitHub"
          >
            <Github className="size-5" />
          </a>
          
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="size-5" />
          </a>
          
          <a
            href="mailto:ramashish@example.com"
            className="text-zinc-500 hover:text-white transition-colors"
            title="Email"
          >
            <Mail className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
