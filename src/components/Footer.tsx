"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";


const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);


export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("saibalajidasari123@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: <LinkedinIcon />, href: "https://www.linkedin.com/in/dasari-saibalaji-57549128a", name: "LinkedIn" },
  ];

  return (
    <footer id="contact" className="relative bg-[#070709] border-t border-white/[0.04] pt-32 pb-16 px-6 sm:px-12 overflow-hidden z-20">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[300px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Marquee Loop */}
      <div className="absolute top-0 left-0 w-full overflow-hidden py-4 border-b border-white/[0.02] bg-white/[0.01]">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            CREATIVE EXCELLENCE
          </span>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            DEVELOPMENT & DESIGN
          </span>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            PIXEL-PERFECT INTERACTIVES
          </span>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            CREATIVE EXCELLENCE
          </span>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            DEVELOPMENT & DESIGN
          </span>
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500 mx-8">
            PIXEL-PERFECT INTERACTIVES
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        {/* Main CTA */}
        <div className="text-center max-w-2xl mb-24">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold block mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white mb-8">
            Let&apos;s connect & collaborate.
          </h2>

          {/* Copy-paste Email Card */}
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl glassmorphism border border-white/10 shadow-lg mb-8">
            <span className="text-sm font-semibold tracking-wider text-gray-300 font-mono">
              saibalajidasari123@gmail.com
            </span>
            <button
              onClick={copyEmail}
              className="relative w-8 h-8 rounded-lg bg-white/5 hover:bg-cyan-500/20 flex items-center justify-center border border-white/10 hover:border-cyan-500/40 text-gray-300 hover:text-cyan-300 transition-all duration-300 clickable"
              title="Copy email address"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Check className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Copy className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Toast tooltip */}
              {copied && (
                <span className="absolute bottom-full mb-2 px-2.5 py-1 rounded bg-emerald-500 text-[10px] font-black text-black tracking-widest uppercase shadow-md select-none pointer-events-none">
                  Copied
                </span>
              )}
            </button>
          </div>

          {/* Additional Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-gray-400 font-medium tracking-wide">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">M:</span>
              <a href="tel:+917842677237" className="hover:text-cyan-300 transition-colors font-mono">+91 7842677237</a>
            </div>
            <div className="hidden sm:block text-gray-700">|</div>
            <div className="flex items-center gap-2 max-w-sm text-center">
              <span className="text-emerald-400 font-bold">A:</span>
              <span>2-55 Vatsavai Vari St, Chinamiram, Bhimavaram, AP</span>
            </div>
          </div>
        </div>

        {/* Socials & Copyright */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/[0.05] gap-6">
          <p className="text-xs text-gray-500 tracking-wider">
            © {new Date().getFullYear()} DASARI SAI BALAJI. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-cyan-500/40 bg-white/5 hover:bg-cyan-500/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all duration-300 clickable"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Styled CSS animation for marquee */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </footer>
  );
}
