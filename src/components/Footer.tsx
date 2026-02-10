"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    gsap.fromTo(
      footer,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: { trigger: footer, start: "top 95%" },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-16 px-6 md:px-12 border-t border-warm-400/10"
      style={{ opacity: 0 }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-4">
            <span className="font-serif text-3xl text-warm-100">
              Raavi<span className="text-warm-400">.</span>
            </span>
            <p className="mt-4 text-sm font-sans font-light text-warm-200/40 max-w-[300px] leading-relaxed">
              Architecture, technology, and project delivery — converged
              into a single, uncompromising practice.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-6">
            <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-4">
              Navigate
            </span>
            <ul className="space-y-3">
              {["Services", "Work", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-sans font-light text-warm-200/50 hover:text-warm-100 transition-colors duration-500"
                    data-cursor-hover
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-4">
              Services
            </span>
            <ul className="space-y-3">
              {["Design", "Permitting", "Construction", "Technology"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#services"
                      className="text-sm font-sans font-light text-warm-200/50 hover:text-warm-100 transition-colors duration-500"
                      data-cursor-hover
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-4">
              Connect
            </span>
            <ul className="space-y-3">
              {["LinkedIn", "Instagram", "Behance"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm font-sans font-light text-warm-200/50 hover:text-warm-100 transition-colors duration-500"
                      data-cursor-hover
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="line-separator mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans font-light text-warm-200/30">
            &copy; {new Date().getFullYear()} Raavi Interactive. All rights reserved.
          </p>
          <p className="text-xs font-sans font-light text-warm-200/20">
            Designed with precision. Built without compromise.
          </p>
        </div>
      </div>
    </footer>
  );
}
