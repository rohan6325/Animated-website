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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-700 to-orange-600" />

      {/* Content grid */}
      <div className="relative z-10 w-full h-full flex items-center justify-between px-16">
        {/* Left: Text */}
        <div ref={contentRef} className="flex-1 text-white space-y-6">
          <div className="animate-item text-sm uppercase tracking-widest text-white/70">
            About Us
          </div>
          <h2 className="animate-item text-6xl md:text-7xl font-bold leading-tight">
            Crafting
            <br />
            Digital
            <br />
            <span className="text-orange-200">Excellence</span>
          </h2>
          <p className="animate-item text-xl text-white/80 max-w-xl leading-relaxed">
            We are a team of creative developers and designers passionate about
            pushing the boundaries of what's possible on the web.
          </p>

          {/* Stats */}
          <div className="animate-item grid grid-cols-3 gap-8 pt-8">
            <div>
              <div className="text-5xl font-bold text-orange-200">100+</div>
              <div className="text-sm text-white/70 uppercase mt-2">
                Projects
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-200">50+</div>
              <div className="text-sm text-white/70 uppercase mt-2">
                Clients
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold text-orange-200">5+</div>
              <div className="text-sm text-white/70 uppercase mt-2">Years</div>
            </div>
          </div>
        </div>

        {/* Right: 3D Element */}
        <div className="flex-1 h-[500px]">
          <ThreeScene
            geometryType="octahedron"
            color="#FED7AA"
            rotationSpeed={0.003}
          />
        </div>
      </div>
    </div>
  );
}
