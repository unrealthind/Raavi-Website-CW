"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // Staggered reveal of heading words
    const words = headingRef.current?.querySelectorAll(".word");
    if (words) {
      tl.fromTo(
        words,
        { y: 120, opacity: 0, rotateX: 40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.4,
          stagger: 0.12,
          ease: "power4.out",
        }
      );
    }

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1, ease: "power3.inOut" },
      "-=0.6"
    );

    tl.fromTo(
      subRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.5"
    );

    tl.fromTo(
      ctaRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    );

    tl.fromTo(
      scrollRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      "-=0.2"
    );

    // Parallax on scroll
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrollY = window.scrollY;
      const heading = headingRef.current;
      const sub = subRef.current;
      if (heading) {
        heading.style.transform = `translateY(${scrollY * 0.3}px)`;
        heading.style.opacity = `${1 - scrollY / 800}`;
      }
      if (sub) {
        sub.style.transform = `translateY(${scrollY * 0.15}px)`;
        sub.style.opacity = `${1 - scrollY / 600}`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Subtle radial gradient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-warm-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto text-center" style={{ perspective: "1000px" }}>
        {/* Eyebrow */}
        <div className="mb-8 overflow-hidden">
          <p className="text-sm font-sans font-light tracking-[0.3em] uppercase text-warm-400/80">
            Architecture &middot; Technology &middot; Delivery
          </p>
        </div>

        {/* Main Heading */}
        <h1
          ref={headingRef}
          className="text-display-xl font-serif font-light text-warm-100 mb-6"
          style={{ perspective: "600px" }}
        >
          <span className="word inline-block">We&nbsp;</span>
          <span className="word inline-block">Build&nbsp;</span>
          <span className="word inline-block italic text-warm-400">Exceptional</span>
          <br />
          <span className="word inline-block">Spaces</span>
        </h1>

        {/* Decorative line */}
        <div
          ref={lineRef}
          className="w-24 h-px bg-warm-400/40 mx-auto mb-8"
          style={{ transformOrigin: "center", transform: "scaleX(0)" }}
        />

        {/* Subheading */}
        <p
          ref={subRef}
          className="max-w-[600px] mx-auto text-lg md:text-xl font-sans font-light leading-relaxed text-warm-200/60"
          style={{ opacity: 0 }}
        >
          From vision to reality — design, permitting, and construction
          unified under one roof with precision and craft.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <a
            href="#portfolio"
            className="magnetic-btn px-10 py-4 bg-warm-400/10 border border-warm-400/20 text-warm-100 font-sans text-sm tracking-wide hover:bg-warm-400/20 transition-all duration-600 ease-out-expo"
            data-cursor-hover
          >
            View Our Work
          </a>
          <a
            href="#services"
            className="group flex items-center gap-3 px-6 py-4 text-warm-200/60 hover:text-warm-100 font-sans text-sm tracking-wide transition-colors duration-500"
            data-cursor-hover
          >
            Our Approach
            <svg
              className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ opacity: 0 }}
      >
        <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-200/30">
          Scroll
        </span>
        <div className="w-px h-12 relative overflow-hidden">
          <div className="w-full h-full bg-gradient-to-b from-warm-400/60 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
