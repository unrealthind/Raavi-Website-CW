"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "12", label: "Years of Practice" },
  { value: "98%", label: "On-Time Completion" },
  { value: "40+", label: "Active Team Members" },
];

const principles = [
  {
    title: "Precision Over Speed",
    description:
      "Every decision is deliberate. We measure twice, cut once — and the result speaks for itself.",
  },
  {
    title: "Design as Strategy",
    description:
      "Good design isn't decoration. It's the strategic alignment of space, structure, and human experience.",
  },
  {
    title: "Single-Point Accountability",
    description:
      "One team, one vision, one point of contact. We own the process from foundation to finish.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const principlesRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Header
    gsap.fromTo(
      headerRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
      }
    );

    // Stats counter animation
    const statElements = statsRef.current?.querySelectorAll(".stat-item");
    if (statElements) {
      gsap.fromTo(
        statElements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 85%" },
        }
      );
    }

    // Principles
    const principleCards = principlesRef.current?.querySelectorAll(".principle-card");
    if (principleCards) {
      gsap.fromTo(
        principleCards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: principlesRef.current, start: "top 80%" },
        }
      );
    }

    // Quote
    gsap.fromTo(
      quoteRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: quoteRef.current, start: "top 85%" },
      }
    );

    // Parallax for the background decorative element
    gsap.to(".about-deco", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-48 px-6 md:px-12 overflow-hidden"
    >
      {/* Background decorative circle */}
      <div className="about-deco absolute -right-40 top-1/4 w-[600px] h-[600px] border border-warm-400/5 rounded-full pointer-events-none" />
      <div className="about-deco absolute -left-20 bottom-1/4 w-[400px] h-[400px] border border-warm-400/5 rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="mb-20 md:mb-32" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-warm-400/40" />
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-warm-400/80">
              Our Philosophy
            </span>
          </div>
          <h2 className="text-display-lg font-serif font-light text-warm-100 max-w-[900px]">
            Built on the belief that{" "}
            <span className="italic text-warm-400/80">great architecture</span>{" "}
            demands great process
          </h2>
        </div>

        {/* Stats Bar */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-warm-400/10 mb-20 md:mb-32"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item text-center" style={{ opacity: 0 }}>
              <span className="text-display font-serif font-light text-warm-400">
                {stat.value}
              </span>
              <span className="block mt-2 text-xs font-sans tracking-[0.2em] uppercase text-warm-200/40">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div ref={principlesRef} className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-20 md:mb-32">
          {principles.map((p, i) => (
            <div
              key={p.title}
              className="principle-card group"
              style={{ opacity: 0 }}
            >
              <div className="w-8 h-px bg-warm-400/30 mb-6 group-hover:w-16 transition-all duration-700 ease-out-expo" />
              <h3 className="text-xl font-serif font-light text-warm-100 mb-4">
                {p.title}
              </h3>
              <p className="text-sm font-sans font-light leading-relaxed text-warm-200/50">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* Pull Quote */}
        <div ref={quoteRef} className="max-w-[800px] mx-auto text-center" style={{ opacity: 0 }}>
          <svg
            className="w-8 h-8 mx-auto mb-6 text-warm-400/30"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
          </svg>
          <blockquote className="text-heading font-serif font-light italic text-warm-200/70 mb-6">
            Architecture is not about building. It&apos;s about the conversations
            between space, light, and the people who inhabit them.
          </blockquote>
          <cite className="text-sm font-sans font-light tracking-wider uppercase text-warm-400/50 not-italic">
            Raavi Interactive — Founding Principle
          </cite>
        </div>
      </div>
    </section>
  );
}
