"use client";

import CubeScroll from "@/components/CubeScroll";
import HomeFace from "@/components/cube-faces/HomeFace";
import AboutFace from "@/components/cube-faces/AboutFace";
import ProjectsFace from "@/components/cube-faces/ProjectsFace";
import ContactFace from "@/components/cube-faces/ContactFace";

export default function Home() {
  const cubeFaces = [
    {
      id: "home",
      component: <HomeFace />,
      color: "#6366f1", // Vibrant indigo
    },
    {
      id: "about",
      component: <AboutFace />,
      color: "#f43f5e", // Vibrant rose/pink
    },
    {
      id: "projects",
      component: <ProjectsFace />,
      color: "#10b981", // Vibrant emerald green
    },
    {
      id: "contact",
      component: <ContactFace />,
      color: "#f59e0b", // Vibrant amber/orange
    },
  ];

  return (
    <main>
      <CubeScroll faces={cubeFaces} />
    </main>
  );
}
