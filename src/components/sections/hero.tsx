"use client";

import React, { useEffect, useState } from "react";
import { SilkBackground } from "@/components/ui/silk-background";
import { GlassDock, GlassButton, GlassFilter } from "@/components/ui/liquid-glass";
import type { DockIcon } from "@/components/ui/liquid-glass";
import { MorphingText } from "@/components/ui/morphing-text";
import { Github, Download } from "lucide-react";

const techIcons: DockIcon[] = [
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    alt: "React",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    alt: "TypeScript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    alt: "Node.js",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    alt: "Python",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    alt: "C++",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg",
    alt: "GCP",
  },
];

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative">
      <SilkBackground className="min-h-screen">
        <GlassFilter />

        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-20">
          {/* Morphing Name */}
          <div className={`transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <MorphingText 
              texts={[
                "Machine Learning",
                "Data Structures & Algorithms",
                "Cloud Enthusiast",
                "B.Tech Undergrad",
                "Shivam Parmar"
              ]}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light tracking-[-0.04em] leading-none text-white mix-blend-difference font-serif whitespace-nowrap"
              style={{ textShadow: "0 0 60px rgba(255, 255, 255, 0.08)" }}
            />
          </div>

          <div
            className={`
              mt-6 text-sm sm:text-base md:text-lg
              font-light tracking-[0.15em] uppercase
              text-gray-400
              transition-all duration-1000 delay-300
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            Algorithms, data, and systems—made interactive.
          </div>



          {/* Tech Stack Dock */}
          <div
            className={`
              mt-12 transition-all duration-1000 delay-500
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            <GlassDock icons={techIcons} />
          </div>

          {/* CTA Buttons */}
          <div
            className={`
              mt-10 flex flex-wrap gap-4 items-center justify-center
              transition-all duration-1000 delay-700
              ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            <GlassButton
              href="https://github.com/shivamparmar07"
            >
              <div className="flex items-center gap-2 text-white text-base">
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </div>
            </GlassButton>

            <GlassButton
              href="https://drive.google.com/file/d/1Jg9mwtMiJeGeO1w6Eg5FiAdQ4rsVal0J/view?usp=drive_link"
            >
              <div className="flex items-center gap-2 text-white text-base">
                <Download className="w-5 h-5" />
                <span>Resume</span>
              </div>
            </GlassButton>
          </div>
        </div>
      </SilkBackground>
    </section>
  );
}
