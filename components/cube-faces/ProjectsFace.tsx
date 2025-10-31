"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ThreeScene from "../ThreeScene";

/**
 * ProjectsFace Component
 *
 * The back face of the cube - Projects/Portfolio section
 */
export default function ProjectsFace() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll(".project-card");

    gsap.from(cards, {
      opacity: 0,
      scale: 0.8,
      duration: 0.6,
      stagger: 0.1,
      ease: "back.out(1.7)",
    });
  }, []);

  const projects = [
    {
      title: "Project Alpha",
      category: "Web Design",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Project Beta",
      category: "3D Experience",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Project Gamma",
      category: "Mobile App",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Project Delta",
      category: "Branding",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-800 to-cyan-700" />

      {/* Floating 3D element */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10">
        <ThreeScene
          geometryType="torus"
          color="#ffffff"
          rotationSpeed={0.002}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-16">
        <div className="text-center mb-12">
          <div className="text-sm uppercase tracking-widest text-cyan-300 mb-4">
            Our Work
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Featured
            <br />
            <span className="text-cyan-300">Projects</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 gap-6 max-w-5xl w-full"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group cursor-pointer"
            >
              <div
                className={`relative h-64 rounded-2xl bg-gradient-to-br ${project.color} p-8 flex flex-col justify-end overflow-hidden transition-transform duration-300 group-hover:scale-105`}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 right-4 w-32 h-32 border-2 border-white rounded-full" />
                  <div className="absolute bottom-4 left-4 w-24 h-24 border-2 border-white rounded-full" />
                </div>

                <div className="relative z-10">
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-3xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
