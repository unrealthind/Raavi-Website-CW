"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Architectural Design",
    description:
      "From concept to construction documents — bespoke residential, commercial, and mixed-use design that merges form with function.",
    details: ["Concept Development", "Schematic Design", "Construction Documents", "3D Visualization"],
  },
  {
    number: "02",
    title: "Permitting & Approvals",
    description:
      "We navigate the regulatory landscape so you don't have to. Full-service permitting from zoning analysis to final approvals.",
    details: ["Zoning Analysis", "Building Permits", "Variance Applications", "Code Compliance"],
  },
  {
    number: "03",
    title: "Construction Management",
    description:
      "End-to-end project delivery with meticulous oversight. On schedule, on budget, without compromise.",
    details: ["General Contracting", "Budget Management", "Quality Assurance", "Timeline Oversight"],
  },
  {
    number: "04",
    title: "Technology Integration",
    description:
      "Smart building systems, digital twin modeling, and technology-forward solutions for the modern built environment.",
    details: ["Smart Building Systems", "Digital Twin Modeling", "BIM Coordination", "Sustainability Tech"],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Header reveal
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
          toggleActions: "play none none none",
        },
      }
    );

    // Cards staggered reveal
    const cards = cardsRef.current?.querySelectorAll(".service-card");
    if (cards) {
      gsap.fromTo(
        cards,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Horizontal lines
    const lines = section.querySelectorAll(".hr-animated");
    lines.forEach((line) => {
      gsap.to(line, {
        scaleX: 1,
        duration: 1.2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: line,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-20 md:mb-32" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-warm-400/40" />
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-warm-400/80">
              What We Do
            </span>
          </div>
          <h2 className="text-display-lg font-serif font-light text-warm-100 max-w-[800px]">
            One firm. Every phase.{" "}
            <span className="italic text-warm-400/80">Zero gaps.</span>
          </h2>
          <p className="mt-6 text-lg font-sans font-light text-warm-200/50 max-w-[550px]">
            We collapse the traditional multi-vendor approach into a single,
            accountable partnership — from first sketch to final walkthrough.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef}>
          {services.map((service, i) => (
            <div key={service.number}>
              <div className="hr-animated mb-0" style={{ transform: "scaleX(0)" }} />
              <div className="service-card group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-12 md:py-16 cursor-default">
                {/* Number */}
                <div className="md:col-span-1">
                  <span className="text-sm font-sans text-warm-400/40 tracking-wider">
                    {service.number}
                  </span>
                </div>

                {/* Title */}
                <div className="md:col-span-3">
                  <h3 className="text-heading font-serif font-light text-warm-100 group-hover:text-warm-400 transition-colors duration-700 ease-out-expo">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="md:col-span-4">
                  <p className="text-base font-sans font-light leading-relaxed text-warm-200/50 group-hover:text-warm-200/70 transition-colors duration-700">
                    {service.description}
                  </p>
                </div>

                {/* Details */}
                <div className="md:col-span-4">
                  <ul className="space-y-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm font-sans font-light text-warm-200/40 group-hover:text-warm-200/60 transition-colors duration-700"
                      >
                        <span className="w-1 h-1 bg-warm-400/40 rounded-full flex-shrink-0 group-hover:bg-warm-400 transition-colors duration-700" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {i === services.length - 1 && (
                <div className="hr-animated" style={{ transform: "scaleX(0)" }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
