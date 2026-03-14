"use client";

import React from "react";
import { Code, Gamepad2, MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-16 bg-[#08080d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            About
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Bio */}
          <div className="lg:col-span-2 space-y-5 text-gray-400 text-sm leading-relaxed">
            <p>
              I&apos;m Shivam Parmar, an engineer who enjoys turning algorithms into interactive
              tools. Currently pursuing B.Tech in Electronics and Communication Engineering at the
              National Institute of Technology Delhi, I spend a lot of time exploring how complex
              ideas in algorithms, data, and systems can be transformed into intuitive digital
              experiences.
            </p>
            <p>
              My journey into programming started during school, where the logic and creativity
              behind problem-solving quickly pulled me in. Since then, I&apos;ve developed a strong
              interest in algorithmic thinking and regularly sharpen it through competitive coding on
              platforms like LeetCode. Alongside algorithms, I enjoy building visual and interactive
              applications—from pathfinding visualizers to data-driven tools like my F1 telemetry
              analysis project that transforms racing data into meaningful insights.
            </p>
            <p>
              Lately, I&apos;ve been exploring AI-driven applications and machine learning,
              particularly how intelligent systems can enhance real-world tools and developer
              experiences.
            </p>
          </div>

          {/* Fun Facts Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <h3 className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-5">
                Beyond the Code
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <Gamepad2 className="w-4 h-4 text-purple-400/60 mt-0.5 shrink-0" />
                  <span>Football, Formula 1, and quoting movies</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <MapPin className="w-4 h-4 text-purple-400/60 mt-0.5 shrink-0" />
                  <span>Always planning the next trip around good food and interesting places</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <Code className="w-4 h-4 text-purple-400/60 mt-0.5 shrink-0" />
                  <span>Building software is like sport—there&apos;s always a new challenge to discover</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
