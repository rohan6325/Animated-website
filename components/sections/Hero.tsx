"use client";

import { useEffect, useRef } from "react";
import Section from "../Section";
import gsap from "gsap";

/**
 * Hero Section
 *
 * The opening section with large typography and animated elements.
 * Features split-text animations and a gradient background.
 */
export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !titleRef.current || !subtitleRef.current)
      return;

    // Initial state
    gsap.set([titleRef.current, subtitleRef.current], {
      opacity: 0,
      y: 100,
    });

    // Animate in
    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
    }).to(
      subtitleRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.8"
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <Section className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto text-center">
        <h1
          ref={titleRef}
          className="text-white mb-8 leading-none"
          style={{ willChange: "transform, opacity" }}
        >
          Immersive
          <br />
          <span className="text-gradient">Experience</span>
        </h1>
        <p
          ref={subtitleRef}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto"
          style={{ willChange: "transform, opacity" }}
        >
          Scroll to explore a cinematic journey through design, technology, and
          creativity.
        </p>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-on-scroll">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gray-500 uppercase tracking-wider">
              Scroll
            </span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        </div>
      </div>
    </Section>
  );
}
