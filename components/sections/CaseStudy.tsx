"use client";

import { useEffect, useRef } from "react";
import Section from "../Section";
import ThreeScene from "../ThreeScene";
import gsap from "gsap";

/**
 * Case Study Section
 *
 * Showcases a featured project with parallax layers and
 * multiple animated elements.
 */
export default function CaseStudy() {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // Parallax effects with different speeds
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        x: 100,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "left right",
          end: "right left",
          scrub: 1,
          horizontal: true,
        },
      });
    }

    if (sceneRef.current) {
      gsap.to(sceneRef.current, {
        x: -80,
        rotation: 45,
        scrollTrigger: {
          trigger: sceneRef.current,
          start: "left right",
          end: "right left",
          scrub: 1.5,
          horizontal: true,
        },
      });
    }
  }, []);

  return (
    <Section className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
      <div className="w-full h-full flex flex-col items-center justify-center px-20 relative">
        {/* Background 3D element */}
        <div
          ref={sceneRef}
          className="absolute top-1/2 left-1/4 w-[400px] h-[400px] opacity-20"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <ThreeScene
            geometryType="torus"
            color="#888888"
            rotationSpeed={0.002}
          />
        </div>

        {/* Content */}
        <div className="max-w-5xl w-full relative z-10">
          {/* Label */}
          <div className="text-sm uppercase tracking-widest text-gray-500 mb-8 animate-on-scroll">
            Featured Project
          </div>

          {/* Title */}
          <h2 className="text-white mb-12 animate-on-scroll">
            Project
            <br />
            <span className="text-gradient">Innovation</span>
          </h2>

          {/* Grid layout */}
          <div className="grid grid-cols-2 gap-16">
            {/* Left: Image placeholder with gradient */}
            <div
              ref={imageRef}
              className="animate-on-scroll relative overflow-hidden rounded-2xl aspect-[4/3]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32">
                  <ThreeScene
                    geometryType="sphere"
                    color="#ffffff"
                    rotationSpeed={0.005}
                  />
                </div>
              </div>
            </div>

            {/* Right: Text */}
            <div ref={textRef} className="space-y-6 animate-on-scroll">
              <p className="text-xl text-gray-300">
                An immersive digital experience combining state-of-the-art 3D
                graphics with seamless scroll-driven animations.
              </p>
              <p className="text-lg text-gray-400">
                This project showcases the perfect blend of creativity and
                technology, delivering an unforgettable user experience that
                stands out in the digital landscape.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 pt-4">
                {["Web Design", "3D Graphics", "GSAP", "Three.js"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              {/* CTA */}
              <button className="mt-8 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors duration-300">
                View Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
