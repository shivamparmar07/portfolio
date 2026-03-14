"use client";

import React from "react";
import { GraduationCap, Trophy } from "lucide-react";

interface Education {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  highlights: string[];
}

const educationData: Education[] = [
  {
    institution: "National Institute of Technology, Delhi",
    degree: "B.Tech, Electronics and Communication Engineering",
    period: "Aug 2023 — Aug 2027",
    grade: "CGPA: 6.50 (Till 5th Sem)",
    highlights: [
      "Represented College in All India Inter-NIT Football Tournament",
    ],
  },
  {
    institution: "Kendriya Vidyalaya No. 2, AFS Hindon",
    degree: "10th (93.2%) & 12th (85.4%) — PCM with CS",
    period: "2020 — 2022",
    grade: "",
    highlights: [
      "Scored 100 in Mathematics; CBSE Top 0.1% Merit Certificate",
      "House Captain; represented school in Regional Basketball Tournament",
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6 lg:px-16 bg-[#08080d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Education
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        {/* Timeline */}
        <div className="relative space-y-10 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-white/[0.06] md:before:left-[19px]">
          {educationData.map((edu, idx) => (
            <div key={idx} className="relative pl-12 md:pl-14 group">
              {/* Dot */}
              <div className="absolute left-0 top-1 w-[32px] h-[32px] md:w-[40px] md:h-[40px] rounded-full border border-white/[0.08] bg-white/[0.03] flex items-center justify-center group-hover:border-purple-500/30 transition-colors">
                <GraduationCap className="w-4 h-4 text-purple-400/70" />
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04]">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg font-medium text-white group-hover:text-purple-300 transition-colors">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-gray-400 mt-0.5">{edu.degree}</p>
                    {edu.grade && (
                      <p className="text-xs text-purple-400/70 mt-1 font-medium">
                        {edu.grade}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-gray-600 shrink-0 tracking-wide">
                    {edu.period}
                  </span>
                </div>

                {edu.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {edu.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-gray-500 text-xs flex items-start gap-2"
                      >
                        <Trophy className="w-3 h-3 text-purple-500/50 mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
