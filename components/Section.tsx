"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  backgroundColor?: string;
}

/**
 * Section Component
 *
 * A reusable horizontal panel component that animates its content
 * when it enters the viewport during horizontal scroll.
 *
 * Each section takes up 100vw and triggers animations on entry.
 */
export default function Section({
  children,
  className = "",
  id,
  backgroundColor = "transparent",
}: SectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // Animate section content on entry
    const elements = section.querySelectorAll(
      ".animate-on-scroll"
    );

    if (elements.length === 0) return;

    elements.forEach((element, index) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "left center",
            end: "right center",
            horizontal: true,
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === section) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section ${className}`}
      style={{ backgroundColor }}
    >
      {children}
    </section>
  );
}
