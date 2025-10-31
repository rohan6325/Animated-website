"use client";

import { useEffect, useRef, useState } from "react";
import Section from "../Section";
import ThreeScene from "../ThreeScene";
import gsap from "gsap";

/**
 * Contact Section
 *
 * Final section with contact information and interactive elements.
 * Features hover effects and a 3D background element.
 */
export default function Contact() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const emailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !emailRef.current) return;

    // Animate on hover
    if (hoveredItem && emailRef.current) {
      gsap.to(emailRef.current, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
    } else if (emailRef.current) {
      gsap.to(emailRef.current, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [hoveredItem]);

  const contactItems = [
    {
      id: "email",
      label: "Email",
      value: "hello@studio.com",
      href: "mailto:hello@studio.com",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "/in/studio",
      href: "https://linkedin.com",
    },
    {
      id: "twitter",
      label: "Twitter",
      value: "@studio",
      href: "https://twitter.com",
    },
    {
      id: "instagram",
      label: "Instagram",
      value: "@studio",
      href: "https://instagram.com",
    },
  ];

  return (
    <Section className="bg-[#0a0a0a] relative">
      {/* Background 3D Scene */}
      <div className="absolute inset-0 opacity-10">
        <ThreeScene
          geometryType="box"
          color="#ffffff"
          rotationSpeed={0.001}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-16 animate-on-scroll">
          <div className="text-sm uppercase tracking-widest text-gray-500 mb-6">
            Get in touch
          </div>
          <h2 className="text-white">
            Let&apos;s create
            <br />
            something
            <br />
            <span className="text-gradient">extraordinary</span>
          </h2>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Left: Message */}
          <div className="space-y-6 animate-on-scroll">
            <p className="text-xl text-gray-300">
              Ready to bring your vision to life? We&apos;re here to help create
              digital experiences that inspire and engage.
            </p>
            <p className="text-lg text-gray-400">
              Whether you have a project in mind or just want to chat about
              possibilities, we&apos;d love to hear from you.
            </p>
          </div>

          {/* Right: Contact Methods */}
          <div className="space-y-4 animate-on-scroll">
            {contactItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="block group"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="flex items-center justify-between p-6 border border-white/10 rounded-lg hover:border-white/30 transition-all duration-300 hover:bg-white/5">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      {item.label}
                    </div>
                    <div className="text-lg text-white group-hover:text-gradient transition-all duration-300">
                      {item.value}
                    </div>
                  </div>
                  <div className="text-white group-hover:translate-x-2 transition-transform duration-300">
                    →
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 animate-on-scroll">
          <div className="text-gray-500 text-sm">
            © 2024 Studio. All rights reserved.
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
