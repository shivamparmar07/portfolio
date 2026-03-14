"use client";

import React from "react";
import { AnimatedLink } from "@/components/ui/css-link";
import { Github, ExternalLink } from "lucide-react";

interface Project {
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "AI Telemetry — RaceExplainer",
    description:
      "F1 telemetry analysis app integrating the OpenF1 API with rate-limited backend polling, in-memory caching, and WebSocket broadcasts for live race updates.",
    highlights: [
      "Timestamp-based position correlation & qualifying-derived grid positions",
      "Fastest-lap & pit-stop calculations with interactive visualizations",
      "AI-powered race analysis using Google Gemini",
    ],
    techStack: [
      "Node.js",
      "Express",
      "TypeScript",
      "React",
      "Vite",
      "Recharts",
      "WebSocket",
      "Tailwind CSS",
      "Gemini AI",
    ],
    repoUrl: "https://github.com/shivamparmar07/f1-ai-telemetry",
    image: "/images/f1-telemetry.png",
  },
  {
    title: "Pathfinding & Maze Visualizer",
    description:
      "Interactive web application to visualize Dijkstra's, BFS, and recursive backtracker algorithms with real-time animations and configurable grids.",
    highlights: [
      "Dynamic grid resizing from 10×10 to 50×50",
      "Adjustable animation speeds and responsive design",
      "Multiple algorithm support with visual comparison",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript (ES6+)", "C++", "STL"],
    repoUrl: "https://github.com/shivamparmar07/maze-finder",
    image: "/images/pathfinder.png",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-16 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Projects
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <article
              key={idx}
              className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden
                         transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04]
                         hover:shadow-[0_8px_40px_rgba(120,80,200,0.06)]"
            >
              {/* Project Image */}
              {project.image && (
                <div className="relative w-full h-48 overflow-hidden border-b border-white/[0.06]">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
                </div>
              )}

              <div className="p-8">
                {/* Title */}
                <h3 className="text-xl font-medium text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-6">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-gray-500 text-xs flex items-start gap-2"
                    >
                      <span className="text-purple-500/60 mt-1">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] rounded-full border border-white/[0.08] text-gray-400 bg-white/[0.02]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-6 text-sm text-gray-300">
                  <AnimatedLink href={project.repoUrl} className="flex items-center gap-1.5">
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </AnimatedLink>
                  {project.liveUrl && (
                    <AnimatedLink href={project.liveUrl} className="flex items-center gap-1.5">
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </AnimatedLink>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

