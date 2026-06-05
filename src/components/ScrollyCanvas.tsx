"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import Overlay from "./Overlay";

const TOTAL_FRAMES = 160;

const pad = (num: number, size: number) => {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
};

const getFrameUrl = (index: number) => {
  return `/sequence/frame_${pad(index, 3)}_delay-0.05s.webp`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const frameRequestRef = useRef<number | null>(null);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Cover-fit draw: fills entire canvas like CSS object-fit: cover
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[index];

    if (!ctx || !img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    if (cw === 0 || ch === 0) return;

    // Object-fit: cover
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // Resize canvas buffer to match screen
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(window.innerWidth * dpr);
    const h = Math.round(window.innerHeight * dpr);

    if (canvasSizeRef.current.w !== w || canvasSizeRef.current.h !== h) {
      canvas.width = w;
      canvas.height = h;
      canvasSizeRef.current = { w, h };
    }

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // 1. Preload all frames
  useEffect(() => {
    let active = true;
    const images: HTMLImageElement[] = [];
    let count = 0;

    const onLoad = () => {
      if (!active) return;
      count++;
      setLoadedCount(count);
      if (count === TOTAL_FRAMES) {
        setTimeout(() => setIsLoaded(true), 400);
      }
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = onLoad;
      img.onerror = onLoad;
      images.push(img);
    }

    imagesRef.current = images;
    return () => { active = false; };
  }, []);

  // 2. Set up resize handling
  useEffect(() => {
    if (!isLoaded) return;

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);
    return () => window.removeEventListener("resize", syncCanvasSize);
  }, [isLoaded, syncCanvasSize]);

  // 3. Scroll → frame mapping
  useEffect(() => {
    if (!isLoaded) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(latest * (TOTAL_FRAMES - 1)))
      );

      if (currentFrameRef.current === frameIndex) return;
      currentFrameRef.current = frameIndex;

      if (frameRequestRef.current !== null) {
        cancelAnimationFrame(frameRequestRef.current);
      }

      frameRequestRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex);
      });
    });

    drawFrame(0);

    return () => {
      unsubscribe();
      if (frameRequestRef.current !== null) {
        cancelAnimationFrame(frameRequestRef.current);
      }
    };
  }, [scrollYProgress, isLoaded, drawFrame]);

  const progressPercentage = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <>
      {/* FIXED full-screen canvas behind everything */}
      <div className="fixed inset-0 z-0 bg-[#0f0f12]">
        <canvas
          ref={canvasRef}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
          }}
        />
        {/* Cinematic vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(15, 15, 18, 0.6) 100%)",
          }}
        />
      </div>

      {/* Cinematic Loader */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f0f12] text-white"
          >
            <div className="relative flex flex-col items-center gap-6">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.03)" strokeWidth="3" fill="none" />
                  <motion.circle
                    cx="48" cy="48" r="40" stroke="#22d3ee" strokeWidth="3" fill="none"
                    strokeDasharray="251.2"
                    animate={{ strokeDashoffset: 251.2 - (251.2 * progressPercentage) / 100 }}
                    transition={{ duration: 0.1 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-cyan-400">
                  {progressPercentage}%
                </div>
              </div>
              <div className="text-center">
                <h2 className="text-sm uppercase tracking-[0.25em] font-semibold text-gray-300">
                  Initializing Experience
                </h2>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
                  Loading Frame Assets
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll track — this div's height controls the scroll distance */}
      <section ref={containerRef} id="story" className="relative w-full h-[500vh] z-[1]">
        {/* Content overlays sit inside the scroll track */}
        <div className="sticky top-0 w-full h-screen pointer-events-none">
          {isLoaded && <Overlay scrollYProgress={scrollYProgress} />}
        </div>
      </section>
    </>
  );
}
