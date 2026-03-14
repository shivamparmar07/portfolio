"use client";

import React from "react";
import { AnimatedLink } from "@/components/ui/css-link";
import { ExternalLink, Award } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  description: string;
  credentialUrl: string;
}

const certifications: Certification[] = [
  {
    title: "Cloud Computing Foundations",
    issuer: "Google",
    description:
      "Explored Google Cloud compute services, cloud architecture fundamentals, and modern infrastructure concepts.",
    credentialUrl:
      "https://www.cloudskillsboost.google/public_profiles/0d81266f-7997-4605-9b8b-ad9e4c885ab9/badges/5770424",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    description:
      "Covered fundamentals of Generative AI, real-world applications, and Google's AI development tools.",
    credentialUrl:
      "https://www.cloudskillsboost.google/public_profiles/0d81266f-7997-4605-9b8b-ad9e4c885ab9/badges/5859120",
  },
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    description:
      "Foundational AI/ML concepts, deep learning (CNNs, RNNs, LSTMs), generative AI, large language models, and OCI AI/ML services including Oracle 23ai and Select AI.",
    credentialUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=252070F1184733E233EDEBC013149D0F3FCACE34B7A8945133DCA852E055CEF5",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 lg:px-16 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Certifications
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        {/* Cert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 
                         transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04]"
            >
              <div className="flex items-start gap-3 mb-4">
                <Award className="w-5 h-5 text-purple-400/70 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-base font-medium text-white group-hover:text-purple-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{cert.issuer}</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {cert.description}
              </p>

              <AnimatedLink href={cert.credentialUrl} className="text-sm text-gray-300">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                View Credential
              </AnimatedLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
