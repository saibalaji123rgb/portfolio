"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Terminal, Cpu, Sparkles } from "lucide-react";

interface Project {
  title: string;
  description: string;
  category: string;
  tags: string[];
  number: string;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    number: "01",
    title: "Digital E-scape Den 2.0",
    description: "Designed and coordinated a multi-round technical experience combining logic challenges, visual pattern puzzles, and clue-based problem solving for student engineers.",
    category: "Event Architecture / Clue Solving",
    tags: ["IEEE SPS", "Logic Design", "Event Org"],
    icon: <Sparkles className="w-5 h-5 text-cyan-400" />,
  },
  {
    number: "02",
    title: "IC Debugging Lab",
    description: "Structured and executed a circuit debugging competition utilizing physical IC trainer kits to diagnose logic gates, wiring errors, and troubleshoot analog signals.",
    category: "Hardware Systems / Debugging",
    tags: ["Digital Circuits", "IC Trainers", "Hardware Debugging"],
    icon: <Cpu className="w-5 h-5 text-emerald-400" />,
  },
  {
    number: "03",
    title: "IAS Web Platform",
    description: "Managed website updates, technical content, and interactive schedules for the Industry Applications Society student chapter, optimizing engagement and loading speeds.",
    category: "Webmaster / Content Systems",
    tags: ["HTML5", "Python Scripting", "Web Systems"],
    icon: <Terminal className="w-5 h-5 text-purple-400" />,
  },
];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="project-card group relative p-8 rounded-3xl glassmorphism hover:border-cyan-500/30 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden shadow-2xl"
    >
      {/* Dynamic Cursor Light Spot */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: "radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(34, 211, 238, 0.08), transparent 75%)",
        }}
      />

      {/* Hover background lines */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-br from-cyan-500/10 to-transparent blur-[80px] rounded-full pointer-events-none z-0 group-hover:scale-125 transition-transform duration-700" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <span className="text-[10px] font-bold tracking-[0.25em] text-gray-500 group-hover:text-cyan-400 transition-colors">
              {project.category}
            </span>
            <span className="text-3xl font-extrabold text-white/10 group-hover:text-white/20 font-mono tracking-tight transition-colors select-none">
              {project.number}
            </span>
          </div>

          {/* Title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all duration-500">
              {project.icon}
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight uppercase group-hover:text-cyan-300 transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed font-medium mb-8">
            {project.description}
          </p>
        </div>

        {/* Tags and Action */}
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-medium text-gray-400 tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
              View Case Study
            </span>
            <div className="w-10 h-10 rounded-full border border-white/10 group-hover:border-cyan-500/40 group-hover:bg-cyan-500/15 flex items-center justify-center transition-all duration-300 clickable">
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative pb-32 px-6 sm:px-12 z-10">
      {/* Gradient transition from canvas to opaque background */}
      <div className="absolute top-0 left-0 right-0 h-[30vh] bg-gradient-to-b from-transparent via-[#0a0a0c]/80 to-[#0a0a0c] pointer-events-none z-0" />
      <div className="absolute top-[30vh] left-0 right-0 bottom-0 bg-[#0a0a0c] z-0" />

      {/* Background visual grid elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-[1]" />

      <div className="max-w-6xl mx-auto relative z-10 pt-[35vh]">
        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold block mb-4"
          >
            Curated Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-white uppercase"
          >
            Curating Technical & Leadership Activities.
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mt-6 rounded-full" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
