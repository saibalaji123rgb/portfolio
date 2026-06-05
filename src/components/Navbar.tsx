"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <div className="flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-full glassmorphism pointer-events-auto shadow-lg shadow-black/20">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg font-bold tracking-wider text-white select-none clickable flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-emerald-500 flex items-center justify-center font-black text-[11px] text-black shadow-inner shadow-white/40">
            DSB
          </span>
          <span className="hidden sm:inline-block font-medium bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            DASARI SAI BALAJI
          </span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-6 md:gap-8">
          <button
            onClick={() => scrollToSection("story")}
            className="text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-white transition-colors clickable"
          >
            Story
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-white transition-colors clickable"
          >
            Work
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-white transition-colors clickable"
          >
            Contact
          </button>
        </nav>

        {/* CTA Button */}
        <div>
          <button
            onClick={() => scrollToSection("contact")}
            className="relative px-4 py-2 text-xs font-bold tracking-widest uppercase text-white rounded-full bg-white/5 border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300 clickable"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </motion.header>
  );
}
