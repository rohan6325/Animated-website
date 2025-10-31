"use client";

import { useEffect, useRef } from "react";
import Section from "../Section";
import ThreeScene from "../ThreeScene";
import gsap from "gsap";

/**
 * About Section
 *
 * Features a 3D rotating geometry alongside descriptive text.
 * Demonstrates the integration of Three.js with the horizontal scroll.
 */
export default function About() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !contentRef.current) return;

    // Parallax effect on scroll
    gsap.to(contentRef.current, {
      x: -50,
      scrollTrigger: {
        trigger: contentRef.current,
        start: "left right",
        end: "right left",
        scrub: 1,
        horizontal: true,
      },
    });
  }, []);

  return (
    <Section className="bg-[#0f0f0f]">
      <div className="w-full h-full flex items-center justify-between gap-16 px-20">
        {/* Left: Text Content */}
        <div ref={contentRef} className="flex-1 space-y-6 animate-on-scroll">
          <div className="text-sm uppercase tracking-widest text-gray-500">
            About
          </div>
          <h2 className="text-white">
            Pushing the
            <br />
            boundaries of
            <br />
            <span className="text-gradient">digital design</span>
          </h2>
          <div className="space-y-4 max-w-xl">
            <p className="text-lg text-gray-400">
              We craft award-worthy digital experiences that blend cutting-edge
              technology with stunning visual design.
            </p>
            <p className="text-lg text-gray-400">
              Our approach combines immersive 3D graphics, smooth animations,
              and intuitive interactions to create unforgettable journeys.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8">
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold text-white">50+</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">
                Projects
              </div>
            </div>
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold text-white">15</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">
                Awards
              </div>
            </div>
            <div className="animate-on-scroll">
              <div className="text-4xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">
                Passion
              </div>
            </div>
          </div>
        </div>

        {/* Right: 3D Scene */}
        <div className="flex-1 h-[600px] animate-on-scroll">
          <ThreeScene
            geometryType="octahedron"
            color="#ffffff"
            rotationSpeed={0.003}
          />
        </div>
      </div>
    </Section>
  );
}
