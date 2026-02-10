"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Revelstoke Estate",
    category: "Residential",
    location: "British Columbia, Canada",
    area: "12,400 sq ft",
    description:
      "A mountain retreat that harmonizes with its alpine landscape — floor-to-ceiling glass, cantilevered volumes, and natural stone define this sanctuary above the clouds.",
    color: "#2d2520",
    gradient: "from-warm-900/80 via-warm-950/60 to-transparent",
  },
  {
    id: 2,
    title: "The Meridian Tower",
    category: "Commercial",
    location: "Vancouver, BC",
    area: "86,000 sq ft",
    description:
      "A 22-storey mixed-use development blending retail, office, and residential programming with a landscaped podium and LEED Gold certification.",
    color: "#1c1917",
    gradient: "from-stone-900/80 via-stone-950/60 to-transparent",
  },
  {
    id: 3,
    title: "Coastal Pavilion",
    category: "Hospitality",
    location: "Tofino, BC",
    area: "8,200 sq ft",
    description:
      "A beachfront hospitality venue with sculptural timber framing, retractable glazing, and a design language rooted in Pacific Northwest craft.",
    color: "#292524",
    gradient: "from-stone-800/80 via-stone-900/60 to-transparent",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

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
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
        },
      }
    );

    // Project cards with stagger
    const cards = projectsRef.current?.querySelectorAll(".project-card");
    if (cards) {
      cards.forEach((card, i) => {
        // Image reveal
        const imageWrapper = card.querySelector(".image-wrapper");
        const overlay = card.querySelector(".image-overlay");

        gsap.fromTo(
          card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );

        if (overlay) {
          gsap.fromTo(
            overlay,
            { scaleX: 1 },
            {
              scaleX: 0,
              duration: 1.2,
              ease: "power4.inOut",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
              },
            }
          );
        }

        if (imageWrapper) {
          gsap.fromTo(
            imageWrapper,
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
              },
            }
          );
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-20 md:mb-32" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-warm-400/40" />
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-warm-400/80">
              Selected Work
            </span>
          </div>
          <h2 className="text-display-lg font-serif font-light text-warm-100 max-w-[900px]">
            Projects that define{" "}
            <span className="italic text-warm-400/80">the standard</span>
          </h2>
        </div>

        {/* Projects */}
        <div ref={projectsRef} className="space-y-24 md:space-y-40">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`project-card grid grid-cols-1 ${
                i % 2 === 0
                  ? "lg:grid-cols-[1.2fr_0.8fr]"
                  : "lg:grid-cols-[0.8fr_1.2fr]"
              } gap-8 lg:gap-16 items-center`}
              style={{ opacity: 0 }}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden aspect-[4/3] lg:aspect-[16/10] ${
                  i % 2 !== 0 ? "lg:order-2" : ""
                }`}
              >
                <div
                  className="image-overlay absolute inset-0 bg-[#0a0a08] z-10"
                  style={{ transformOrigin: i % 2 === 0 ? "right" : "left" }}
                />
                <div className="image-wrapper w-full h-full">
                  {/* Placeholder architectural visualization */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${project.gradient}`}
                    style={{ backgroundColor: project.color }}
                  >
                    {/* SVG architectural sketch placeholder */}
                    <svg
                      className="w-full h-full opacity-20"
                      viewBox="0 0 800 500"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Building outline */}
                      <line x1="100" y1="400" x2="100" y2="120" stroke="rgba(191,171,146,0.4)" strokeWidth="1" />
                      <line x1="100" y1="120" x2="350" y2="80" stroke="rgba(191,171,146,0.4)" strokeWidth="1" />
                      <line x1="350" y1="80" x2="700" y2="120" stroke="rgba(191,171,146,0.4)" strokeWidth="1" />
                      <line x1="700" y1="120" x2="700" y2="400" stroke="rgba(191,171,146,0.4)" strokeWidth="1" />
                      <line x1="100" y1="400" x2="700" y2="400" stroke="rgba(191,171,146,0.4)" strokeWidth="1" />
                      {/* Windows */}
                      {[180, 280, 380, 480, 580].map((x) =>
                        [180, 260, 340].map((y) => (
                          <rect
                            key={`${x}-${y}`}
                            x={x}
                            y={y}
                            width="40"
                            height="50"
                            stroke="rgba(191,171,146,0.25)"
                            strokeWidth="0.5"
                            fill="rgba(191,171,146,0.03)"
                          />
                        ))
                      )}
                      {/* Ground line */}
                      <line x1="50" y1="400" x2="750" y2="400" stroke="rgba(191,171,146,0.3)" strokeWidth="0.5" />
                      {/* Perspective lines */}
                      <line x1="350" y1="80" x2="350" y2="400" stroke="rgba(191,171,146,0.1)" strokeWidth="0.5" strokeDasharray="4 8" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${i % 2 !== 0 ? "lg:order-1 lg:text-right" : ""}`}>
                <span className="text-xs font-sans tracking-[0.3em] uppercase text-warm-400/60 mb-4 block">
                  {project.category}
                </span>
                <h3 className="text-display font-serif font-light text-warm-100 mb-4">
                  {project.title}
                </h3>
                <p className="text-base font-sans font-light leading-relaxed text-warm-200/50 mb-8 max-w-[450px]">
                  {project.description}
                </p>

                {/* Metadata */}
                <div className={`flex gap-8 mb-8 ${i % 2 !== 0 ? "lg:justify-end" : ""}`}>
                  <div>
                    <span className="text-xs font-sans tracking-wider uppercase text-warm-400/40 block mb-1">
                      Location
                    </span>
                    <span className="text-sm font-sans font-light text-warm-200/70">
                      {project.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-sans tracking-wider uppercase text-warm-400/40 block mb-1">
                      Area
                    </span>
                    <span className="text-sm font-sans font-light text-warm-200/70">
                      {project.area}
                    </span>
                  </div>
                </div>

                <a
                  href="#"
                  className="group inline-flex items-center gap-3 text-sm font-sans tracking-wide text-warm-400/70 hover:text-warm-400 transition-colors duration-500"
                  data-cursor-hover
                >
                  View Project
                  <svg
                    className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
