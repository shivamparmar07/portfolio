"use client";

import React from "react";
import { AnimatedLink } from "@/components/ui/css-link";
import { Briefcase, ExternalLink } from "lucide-react";

interface Experience {
  role: string;
  company: string;
  period: string;
  lorUrl?: string;
  highlights: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    role: "Web Development Intern",
    company: "FNF Coliving",
    period: "June 2025 — Aug 2025",
    lorUrl:
      "https://drive.google.com/file/d/1DRF_1RONaLUfh4DH8KEOY1xWlZCdrR9n/view?usp=drive_link",
    highlights: [
      "Improved company website by integrating and configuring plugins, enhancing UI/UX elements, and optimizing customer navigation for a smoother user experience.",
      "Collaborated with the development team to ensure responsive design and efficient functionality across devices.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 lg:px-16 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Experience
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8
                         transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-purple-400/70 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-white group-hover:text-purple-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-gray-400 mt-0.5">{exp.company}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-600 shrink-0 tracking-wide">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 mb-5 ml-8">
                {exp.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="text-gray-400 text-sm flex items-start gap-2"
                  >
                    <span className="text-purple-500/60 mt-1">▸</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 ml-8">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] rounded-full border border-white/[0.08] text-gray-400 bg-white/[0.02]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* LOR Link */}
                {exp.lorUrl && (
                  <AnimatedLink href={exp.lorUrl} className="text-sm text-gray-300">
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    Letter of Recommendation
                  </AnimatedLink>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
