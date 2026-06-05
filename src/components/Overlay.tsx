"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1: Hero — visible from 0% to 30% scroll (long hold)
  const opacityS1 = useTransform(scrollYProgress, [0, 0.05, 0.25, 0.32], [0, 1, 1, 0]);
  const yS1 = useTransform(scrollYProgress, [0, 0.32], [0, -60]);

  // Section 2: Expertise — visible from 30% to 62% scroll (long hold)
  const opacityS2 = useTransform(scrollYProgress, [0.30, 0.38, 0.55, 0.63], [0, 1, 1, 0]);
  const yS2 = useTransform(scrollYProgress, [0.30, 0.63], [60, -40]);

  // Section 3: Leadership — visible from 62% to 92% scroll (long hold)
  const opacityS3 = useTransform(scrollYProgress, [0.62, 0.70, 0.85, 0.93], [0, 1, 1, 0]);
  const yS3 = useTransform(scrollYProgress, [0.62, 0.93], [60, -40]);

  // Scroll Indicator (0% to 8% scroll)
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const indicatorY = useTransform(scrollYProgress, [0, 0.06], [0, 20]);

  return (
    <div className="absolute inset-0 z-10 w-full h-full pointer-events-none select-none">
      <div className="relative w-full h-full max-w-6xl mx-auto px-6 sm:px-12">
        {/* Section 1: Hero (Left-aligned) */}
        <motion.div
          style={{ opacity: opacityS1, y: yS1 }}
          className="absolute inset-0 flex flex-col items-start justify-center text-left p-4 md:pl-16 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="flex flex-col items-start max-w-lg"
          >
            {/* Dark scrim behind text for readability */}
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl px-8 py-6">
              <span className="text-xs uppercase tracking-[0.4em] text-cyan-400 font-bold mb-4 block">
                B.Tech ECE &amp; SPS IEEE Vice Chair
              </span>
              <h1
                className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-white leading-none uppercase"
                style={{ textShadow: "0 2px 20px rgba(0,0,0,0.7)" }}
              >
                Sai Balaji
              </h1>
              <div className="w-16 h-[2px] bg-gradient-to-r from-cyan-400 to-emerald-400 my-6 rounded-full" />
              <p
                className="text-sm sm:text-base md:text-lg text-gray-300 max-w-md uppercase tracking-[0.2em] font-medium leading-relaxed"
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
              >
                Engineering electrical systems.
                <br />
                Sculpting digital intelligence.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Section 2: Core Expertise (Right aligned) */}
        <motion.div
          style={{ opacity: opacityS2, y: yS2 }}
          className="absolute inset-0 flex flex-col justify-center items-end text-right p-4 md:pr-16"
        >
          <div
            className="p-8 rounded-2xl border border-white/15 shadow-2xl relative overflow-hidden flex flex-col items-end max-w-lg"
            style={{
              background: "rgba(10, 10, 18, 0.85)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Accent stripe */}
            <div className="absolute top-0 right-0 w-[4px] h-full bg-gradient-to-b from-cyan-400 to-blue-500" />
            
            <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold mb-2 block">
              Core Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 uppercase text-right">
              I engineer systems &amp; intelligence.
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-medium text-right">
              Specializing in Electrical, Electronics, and Communications Engineering. I design efficient circuits and bridge hardware solutions with applied machine learning and clean software architectures.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-left w-full">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                  Hardware &amp; Circuits
                </h4>
                <p className="text-xs text-gray-400">Digital Circuit Design, Semiconductor Devices, Voltage Regulators</p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                  AI &amp; Software
                </h4>
                <p className="text-xs text-gray-400">Applied Machine Learning, Python, HTML, Generative AI</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 3: Leadership & Impact (Left aligned) */}
        <motion.div
          style={{ opacity: opacityS3, y: yS3 }}
          className="absolute inset-0 flex flex-col justify-center items-start text-left p-4 md:pl-16"
        >
          <div
            className="p-8 rounded-2xl border border-white/15 shadow-2xl relative overflow-hidden flex flex-col items-start max-w-lg"
            style={{
              background: "rgba(10, 10, 18, 0.85)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Accent stripe */}
            <div className="absolute top-0 left-0 w-[4px] h-full bg-gradient-to-b from-emerald-400 to-cyan-500" />

            <span className="text-[10px] uppercase tracking-[0.3em] text-emerald-400 font-bold mb-2 block">
              Leadership &amp; Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4 uppercase">
              Driving SPS IEEE Innovation
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-medium">
              As the Vice Chair of the Signal Processing Society at IEEE Amrita Chennai, I organize student events, technical activities, and student challenges, steering collaborative groups toward technical excellence.
            </p>

            <div className="flex justify-start gap-3 flex-wrap">
              <span className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-[10px] font-bold text-gray-200 uppercase tracking-widest">
                Leadership
              </span>
              <span className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-[10px] font-bold text-gray-200 uppercase tracking-widest">
                Teamwork
              </span>
              <span className="px-3 py-1 bg-white/10 border border-white/15 rounded-full text-[10px] font-bold text-gray-200 uppercase tracking-widest">
                Innovation
              </span>
            </div>
          </div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.div
          style={{ opacity: indicatorOpacity, y: indicatorY }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold">
            Scroll to begin
          </span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1 relative">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
