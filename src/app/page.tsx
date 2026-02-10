"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

// Dynamic imports for heavy components to improve initial load
const ArchitecturalCanvas = dynamic(
  () => import("@/components/ArchitecturalCanvas"),
  { ssr: false }
);
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handleLoadComplete} />

      {loaded && (
        <>
          <ArchitecturalCanvas />
          <CustomCursor />
        </>
      )}

      <SmoothScroll>
        <main
          className="relative z-10"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <Navbar />
          <Hero />
          <Marquee />
          <Services />
          <Portfolio />
          <About />
          <Contact />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
