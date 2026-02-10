"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;

    // Scroll-based speed variation
    gsap.to(trackRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 30,
      ease: "none",
    });

    // Speed up on scroll
    gsap.to(trackRef.current, {
      scrollTrigger: {
        trigger: marqueeRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      xPercent: -55,
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const items = [
    "Architecture",
    "Design",
    "Engineering",
    "Construction",
    "Innovation",
    "Precision",
    "Craft",
    "Vision",
  ];

  return (
    <div
      ref={marqueeRef}
      className="py-12 md:py-16 overflow-hidden border-y border-warm-400/10"
    >
      <div ref={trackRef} className="flex items-center gap-8 whitespace-nowrap w-max">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-5xl md:text-7xl font-serif font-light text-warm-100/10 select-none">
              {item}
            </span>
            <span className="w-2 h-2 bg-warm-400/20 rounded-full flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
