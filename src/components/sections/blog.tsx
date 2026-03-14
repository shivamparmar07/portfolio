"use client";

import React from "react";
import { WipeLink } from "@/components/ui/css-link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  url: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "Building Real-Time F1 Telemetry with WebSockets",
    excerpt:
      "A deep dive into integrating the OpenF1 API, managing rate limits, implementing in-memory caching, and broadcasting live race data through WebSocket connections.",
    date: "2025-06-15",
    readTime: "8 min read",
    tags: ["WebSocket", "Node.js", "Real-Time"],
    url: "#",
  },
  {
    title: "Visualizing Graph Algorithms: BFS, Dijkstra & Beyond",
    excerpt:
      "How I built an interactive pathfinding visualizer from scratch — covering algorithm implementation, animation scheduling, and responsive canvas rendering.",
    date: "2025-04-22",
    readTime: "6 min read",
    tags: ["Algorithms", "JavaScript", "Visualization"],
    url: "#",
  },
  {
    title: "Getting Started with Google Cloud as a Student",
    excerpt:
      "My journey through Google Cloud certifications, exploring compute services, generative AI tools, and how to leverage student programs for free cloud credits.",
    date: "2025-03-10",
    readTime: "5 min read",
    tags: ["Cloud", "GCP", "Career"],
    url: "#",
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function Blog() {
  return (
    <section id="blog" className="py-24 px-6 lg:px-16 bg-[#08080d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Writing
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
          <p className="mt-4 text-gray-500 text-sm max-w-lg">
            Technical articles and deep dives on topics I&apos;m passionate about.
          </p>
        </div>

        {/* Post List */}
        <div className="space-y-0 divide-y divide-white/[0.05]">
          {blogPosts.map((post, idx) => (
            <article
              key={idx}
              className="group py-8 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <WipeLink href={post.url} className="text-xl font-medium text-white mb-2">
                    {post.title}
                  </WipeLink>

                  <p className="text-gray-400 text-sm leading-relaxed mt-3 max-w-xl">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-wider text-gray-500 border border-white/[0.06] px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-600 shrink-0 md:pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <a
                href={post.url}
                className="inline-flex items-center gap-1 text-xs text-gray-500 mt-4 hover:text-purple-400 transition-colors group/link"
              >
                Read more
                <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
