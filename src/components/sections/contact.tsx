"use client";

import React, { useState } from "react";
import { Send, Download, MapPin, Mail, Phone } from "lucide-react";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // mailto fallback
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.open(
      `mailto:parmarshivam0412@gmail.com?subject=${subject}&body=${body}`
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-16 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            Get in Touch
          </h2>
          <div className="mt-3 h-px w-20 bg-gradient-to-r from-purple-500/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Feel free to reach out for collaborations, projects, or just to say hi. 
              I&apos;m always open to interesting conversations and opportunities.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-purple-400/60" />
                <span>Delhi, India</span>
              </div>
              <a
                href="mailto:parmarshivam0412@gmail.com"
                className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-purple-400/60" />
                <span>parmarshivam0412@gmail.com</span>
              </a>
              <a
                href="tel:+919318346250"
                className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-purple-400/60" />
                <span>+91 9318346250</span>
              </a>
            </div>

            {/* Resume Download */}
            <div className="mt-10">
              <a
                href="https://drive.google.com/file/d/1DRF_1RONaLUfh4DH8KEOY1xWlZCdrR9n/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                           border border-white/[0.1] bg-white/[0.03] text-white text-sm
                           hover:bg-white/[0.08] hover:border-white/[0.2] transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3
                           text-sm text-white placeholder-gray-600
                           focus:outline-none focus:border-purple-500/40 focus:bg-white/[0.05]
                           transition-all duration-300"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3
                           text-sm text-white placeholder-gray-600
                           focus:outline-none focus:border-purple-500/40 focus:bg-white/[0.05]
                           transition-all duration-300"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3
                           text-sm text-white placeholder-gray-600 resize-none
                           focus:outline-none focus:border-purple-500/40 focus:bg-white/[0.05]
                           transition-all duration-300"
                placeholder="Tell me about your project or just say hello..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl
                         bg-purple-600/80 text-white text-sm font-medium
                         hover:bg-purple-500/90 focus:outline-none focus:ring-2 focus:ring-purple-500/30
                         transition-all duration-300 disabled:opacity-50"
              disabled={submitted}
            >
              {submitted ? (
                <>Sent!</>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
