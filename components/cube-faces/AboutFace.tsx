"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ThreeScene from "../ThreeScene";

/**
 * AboutFace Component
 *
 * The top face of the cube - About section
 */
export default function AboutFace() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const elements = contentRef.current.querySelectorAll(".animate-item");

    gsap.from(elements, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top center",
      },
    });
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-white rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* Content grid */}
      <div className="relative z-10 w-full h-full flex items-center justify-between px-16">
        {/* Left: Text */}
        <div ref={contentRef} className="flex-1 text-white space-y-6">
          <div className="animate-item text-sm uppercase tracking-widest text-rose-200">
            Section 2 • About Us
          </div>
          <h2 className="animate-item text-6xl md:text-7xl font-bold leading-tight drop-shadow-2xl">
            Crafting
            <br />
            Digital
            <br />
            <span className="text-white/80">Excellence</span>
          </h2>
          <p className="animate-item text-xl text-white/90 max-w-xl leading-relaxed drop-shadow-lg">
            We are a team of creative developers and designers passionate about
            pushing the boundaries of what's possible on the web.
          </p>

          {/* Stats */}
          <div className="animate-item grid grid-cols-3 gap-8 pt-8">
            <div>
              <div className="text-5xl font-bold text-white drop-shadow-lg">100+</div>
              <div className="text-sm text-white/70 uppercase mt-2">
                Projects
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white drop-shadow-lg">50+</div>
              <div className="text-sm text-white/70 uppercase mt-2">
                Clients
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white drop-shadow-lg">5+</div>
              <div className="text-sm text-white/70 uppercase mt-2">Years</div>
            </div>
          </div>
        </div>

        {/* Right: 3D Element */}
        <div className="flex-1 h-[500px]">
          <ThreeScene
            geometryType="octahedron"
            color="#ffffff"
            rotationSpeed={0.003}
          />
        </div>
      </div>
    </div>
  );
}
