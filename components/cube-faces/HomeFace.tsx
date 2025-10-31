"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * HomeFace Component
 *
 * The front face of the cube - Home/Hero section
 */
export default function HomeFace() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!titleRef.current || !subtitleRef.current) return;

    // Animate content on mount
    const tl = gsap.timeline({ delay: 0.5 });

    tl.from(titleRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
    }).from(
      subtitleRef.current,
      {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-300 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        <div className="mb-4 text-indigo-200 text-sm uppercase tracking-widest">
          Section 1
        </div>
        <h1
          ref={titleRef}
          className="text-7xl md:text-9xl font-bold text-white mb-6 leading-none drop-shadow-2xl"
        >
          Welcome
        </h1>
        <p
          ref={subtitleRef}
          className="text-2xl md:text-3xl text-white/90 max-w-2xl mx-auto drop-shadow-lg"
        >
          Experience the 3D cube flip scroll
        </p>

        {/* Decorative line */}
        <div className="mt-12 flex justify-center">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>
      </div>
    </div>
  );
}
