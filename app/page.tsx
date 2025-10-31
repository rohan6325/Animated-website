"use client";

import { useEffect, useRef } from "react";
import HorizontalScroll from "@/components/HorizontalScroll";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CaseStudy from "@/components/sections/CaseStudy";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <HorizontalScroll>
        <Hero />
        <About />
        <CaseStudy />
        <Contact />
      </HorizontalScroll>
    </main>
  );
}
