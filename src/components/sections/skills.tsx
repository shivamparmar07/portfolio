"use client";

import React, { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  level: number; // 0–100
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "C++", level: 90 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Express", level: 75 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Vite", level: 75 },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Google Cloud Platform", level: 70 },
      { name: "Oracle Cloud (OCI)", level: 70 },
      { name: "Git & GitHub", level: 85 },
      { name: "WebSockets", level: 70 },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "AI / ML Fundamentals", level: 70 },
      { name: "Deep Learning (CNNs, RNNs)", level: 60 },
      { name: "Generative AI & LLMs", level: 65 },
      { name: "OCI AI Services", level: 65 },
    ],
  },
  {
    title: "Core CS",
    skills: [
      { name: "Data Structures & Algorithms", level: 88 },
      { name: "System Design", level: 60 },
      { name: "REST APIs", level: 82 },
      { name: "Database (SQL)", level: 70 },
    ],
  },
];

function SkillBar({ name, level, isVisible }: { name: string; level: number; isVisible: boolean }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{name}</span>
        <span className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors tabular-nums">
          {level}%
        </span>
      </div>
      <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-600/80 to-purple-400/60 transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${level}%` : "0%",
            transitionDelay: "200ms",
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 px-6 lg:px-16 bg-[#08080d]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Skills
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-6">
                {cat.title}
              </h3>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
