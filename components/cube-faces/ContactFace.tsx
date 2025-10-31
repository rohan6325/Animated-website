"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * ContactFace Component
 *
 * The bottom face of the cube - Contact section
 */
export default function ContactFace() {
  const formRef = useRef<HTMLDivElement>(null);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  useEffect(() => {
    if (!formRef.current) return;

    const elements = formRef.current.querySelectorAll(".form-item");

    gsap.from(elements, {
      opacity: 0,
      x: -30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
    });
  }, []);

  const socialLinks = [
    { name: "Email", handle: "hello@studio.com", icon: "✉" },
    { name: "Twitter", handle: "@studio", icon: "𝕏" },
    { name: "LinkedIn", handle: "/studio", icon: "in" },
    { name: "Instagram", handle: "@studio", icon: "📷" },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-emerald-800 to-teal-700" />

      {/* Animated circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-16">
        <div className="max-w-4xl w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="text-sm uppercase tracking-widest text-emerald-300 mb-4">
              Get in Touch
            </div>
            <h2 className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
              Let&apos;s Create
              <br />
              <span className="text-emerald-300">Together</span>
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Have a project in mind? We&apos;d love to hear about it and help
              bring your vision to life.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {socialLinks.map((social) => (
              <div
                key={social.name}
                className="form-item group cursor-pointer"
                onMouseEnter={() => setHoveredSocial(social.name)}
                onMouseLeave={() => setHoveredSocial(null)}
              >
                <div
                  className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                    hoveredSocial === social.name
                      ? "border-emerald-400 bg-emerald-400/10 transform scale-105"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <div className="text-4xl mb-3 text-center">{social.icon}</div>
                  <div className="text-sm text-white/70 text-center mb-1">
                    {social.name}
                  </div>
                  <div className="text-sm text-emerald-300 text-center font-medium">
                    {social.handle}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div ref={formRef} className="mt-12 text-center">
            <button className="form-item px-12 py-5 bg-emerald-500 hover:bg-emerald-400 text-white text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/50">
              Start a Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
