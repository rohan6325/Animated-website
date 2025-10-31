"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HorizontalScrollProps {
  children: ReactNode;
}

/**
 * HorizontalScroll Component
 *
 * Transforms vertical scrolling into horizontal content movement.
 * As the user scrolls down, the content slides left-to-right,
 * creating a cinematic portfolio-style experience.
 *
 * On mobile devices, falls back to standard vertical scrolling.
 */
export default function HorizontalScroll({ children }: HorizontalScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for mobile devices
    const isMobile = window.innerWidth < 768;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isMobile || prefersReducedMotion) {
      // On mobile or with reduced motion, use standard vertical scroll
      return;
    }

    const container = containerRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!container || !scrollContainer) return;

    // Calculate total scroll width
    const scrollWidth = scrollContainer.scrollWidth;
    const viewportWidth = window.innerWidth;

    // Create horizontal scroll animation
    const scrollTween = gsap.to(scrollContainer, {
      x: -(scrollWidth - viewportWidth),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${scrollWidth - viewportWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Refresh ScrollTrigger on window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {/* Desktop: Horizontal scroll */}
      <div ref={containerRef} className="hidden md:block">
        <div
          ref={scrollContainerRef}
          className="horizontal-scroll-container"
        >
          {children}
        </div>
      </div>

      {/* Mobile: Vertical scroll */}
      <div className="block md:hidden">
        <div className="flex flex-col">
          {children}
        </div>
      </div>
    </>
  );
}
