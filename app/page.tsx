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
      color: "#000000",
    },
    {
      id: "about",
      component: <AboutFace />,
      color: "#991b1b",
    },
    {
      id: "projects",
      component: <ProjectsFace />,
      color: "#1e3a8a",
    },
    {
      id: "contact",
      component: <ContactFace />,
      color: "#064e3b",
    },
  ];

  return (
    <main>
      <CubeScroll faces={cubeFaces} />
    </main>
  );
}
