"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CubeFace {
  id: string;
  component: React.ReactNode;
  color: string;
}

interface CubeScrollProps {
  faces: CubeFace[];
}

/**
 * CubeScroll Component
 *
 * Creates a 3D cube that rotates based on vertical scroll position.
 * Each face of the cube represents a different section.
 * Smooth transitions between faces using GSAP ScrollTrigger.
 */
export default function CubeScroll({ faces }: CubeScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [currentFace, setCurrentFace] = useState(0);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !cubeRef.current) return;

    const container = containerRef.current;
    const cube = cubeRef.current;

    // Check for reduced motion - but still show cube, just no animation
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || isMobile) {
      // Show cube but don't animate
      gsap.set(cube, {
        rotationY: -20,
        rotationX: 0,
      });
      return;
    }

    // Create scroll-triggered cube rotation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: `+=${faces.length * window.innerHeight}`,
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          // Update current face based on progress
          const faceIndex = Math.floor(self.progress * faces.length);
          setCurrentFace(Math.min(faceIndex, faces.length - 1));
        },
      },
    });

    // Set initial tilt to show 3D depth - DRAMATIC angle
    gsap.set(cube, {
      rotationY: -25,
      rotationX: 0,
    });

    // Animate cube rotation through each face with Y-axis rotation to show edges
    faces.forEach((_, i) => {
      if (i > 0) {
        // Add Y-axis rotation during transition to show cube edges - DRAMATIC
        const yRotation = -25 + (i * 15); // Large Y rotation change per face

        tl.to(cube, {
          rotationX: i * -90,
          rotationY: yRotation,
          ease: "power2.inOut",
          duration: 1,
        });
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [faces, isMobile]);

  // Mobile: simple scroll sections
  if (isMobile) {
    return (
      <div className="mobile-sections">
        {faces.map((face, index) => (
          <div
            key={face.id}
            className="min-h-screen w-full flex items-center justify-center"
            style={{ backgroundColor: face.color }}
          >
            {face.component}
          </div>
        ))}
      </div>
    );
  }

  // Desktop: 3D cube
  return (
    <div
      ref={containerRef}
      className="cube-container h-screen w-full overflow-hidden"
      style={{
        perspective: "1500px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      <div className="h-full w-full flex items-center justify-center">
        <div
          ref={cubeRef}
          className="cube"
          style={{
            width: "85vw",
            height: "80vh",
            maxWidth: "1200px",
            maxHeight: "800px",
            position: "relative",
            transformStyle: "preserve-3d",
            transform: "rotateY(-25deg) rotateX(0deg)",
          }}
        >
          {faces.map((face, index) => {
            // Use a DRAMATICALLY larger distance for extreme 3D pop-out effect
            const distance =
              typeof window !== "undefined"
                ? Math.min(window.innerHeight * 0.7, window.innerWidth * 0.7)
                : 800;

            let transform = "";
            switch (index) {
              case 0:
                // Front face
                transform = `rotateX(0deg) translateZ(${distance}px)`;
                break;
              case 1:
                // Top face
                transform = `rotateX(90deg) translateZ(${distance}px)`;
                break;
              case 2:
                // Back face
                transform = `rotateX(180deg) translateZ(${distance}px)`;
                break;
              case 3:
                // Bottom face
                transform = `rotateX(270deg) translateZ(${distance}px)`;
                break;
              default:
                transform = `rotateX(0deg) translateZ(${distance}px)`;
            }

            return (
              <div
                key={face.id}
                className="cube-face"
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  backgroundColor: face.color,
                  transform,
                  backfaceVisibility: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  borderRadius: "12px",
                  border: "6px solid rgba(255, 255, 255, 0.4)",
                  boxShadow: `
                    0 40px 120px rgba(0, 0, 0, 0.9),
                    0 0 0 2px rgba(255, 255, 255, 0.2),
                    inset 0 2px 0 rgba(255, 255, 255, 0.15)
                  `,
                }}
              >
                <div className="face-content w-full h-full">
                  {face.component}
                </div>
              </div>
            );
          })}

          {/* Left and Right side faces for visible edges */}
          {(() => {
            const distance =
              typeof window !== "undefined"
                ? Math.min(window.innerHeight * 0.7, window.innerWidth * 0.7)
                : 800;

            return (
              <>
                {/* Left side */}
                <div
                  className="cube-face cube-side"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#333333",
                    transform: `rotateY(-90deg) translateZ(${distance}px)`,
                    backfaceVisibility: "hidden",
                    borderRadius: "12px",
                    border: "6px solid rgba(255, 255, 255, 0.3)",
                    boxShadow: "0 30px 90px rgba(0, 0, 0, 0.8)",
                  }}
                />
                {/* Right side */}
                <div
                  className="cube-face cube-side"
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#444444",
                    transform: `rotateY(90deg) translateZ(${distance}px)`,
                    backfaceVisibility: "hidden",
                    borderRadius: "12px",
                    border: "6px solid rgba(255, 255, 255, 0.3)",
                    boxShadow: "0 30px 90px rgba(0, 0, 0, 0.8)",
                  }}
                />
              </>
            );
          })()}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 text-sm z-50">
        <div className="flex flex-col items-center gap-2">
          <span className="uppercase tracking-wider">
            Scroll ({currentFace + 1}/{faces.length})
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </div>
  );
}
