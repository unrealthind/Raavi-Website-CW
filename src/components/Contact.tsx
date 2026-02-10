"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      contentRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: contentRef.current, start: "top 85%" },
      }
    );

    gsap.fromTo(
      formRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 85%" },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 md:py-48 px-6 md:px-12"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Content */}
          <div ref={contentRef} style={{ opacity: 0 }}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-warm-400/40" />
              <span className="text-xs font-sans tracking-[0.3em] uppercase text-warm-400/80">
                Get in Touch
              </span>
            </div>

            <h2 className="text-display-lg font-serif font-light text-warm-100 mb-6">
              Let&apos;s build something{" "}
              <span className="italic text-warm-400/80">remarkable</span>
            </h2>

            <p className="text-lg font-sans font-light leading-relaxed text-warm-200/50 mb-12 max-w-[480px]">
              Whether you&apos;re envisioning a private residence, a commercial
              development, or something entirely new — we&apos;d like to hear about it.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-2">
                  Email
                </span>
                <a
                  href="mailto:studio@raaviinteractive.com"
                  className="text-lg font-sans font-light text-warm-200/70 hover:text-warm-100 transition-colors duration-500"
                  data-cursor-hover
                >
                  studio@raaviinteractive.com
                </a>
              </div>
              <div>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-2">
                  Phone
                </span>
                <a
                  href="tel:+16045551234"
                  className="text-lg font-sans font-light text-warm-200/70 hover:text-warm-100 transition-colors duration-500"
                  data-cursor-hover
                >
                  +1 (604) 555-1234
                </a>
              </div>
              <div>
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 block mb-2">
                  Studio
                </span>
                <p className="text-lg font-sans font-light text-warm-200/70">
                  1200 West Pender Street
                  <br />
                  Vancouver, BC V6E 2S9
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form
            ref={formRef}
            className="space-y-8"
            style={{ opacity: 0 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-8">
              {/* Name */}
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 mb-3"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-transparent border-b border-warm-400/15 pb-3 text-lg font-sans font-light text-warm-100 placeholder:text-warm-200/20 focus:outline-none focus:border-warm-400/40 transition-colors duration-500"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 mb-3"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-transparent border-b border-warm-400/15 pb-3 text-lg font-sans font-light text-warm-100 placeholder:text-warm-200/20 focus:outline-none focus:border-warm-400/40 transition-colors duration-500"
                  placeholder="your@email.com"
                />
              </div>

              {/* Project Type */}
              <div className="group">
                <label
                  htmlFor="project-type"
                  className="block text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 mb-3"
                >
                  Project Type
                </label>
                <select
                  id="project-type"
                  className="w-full bg-transparent border-b border-warm-400/15 pb-3 text-lg font-sans font-light text-warm-200/50 focus:outline-none focus:border-warm-400/40 transition-colors duration-500 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#0a0a08]">Select a category</option>
                  <option value="residential" className="bg-[#0a0a08]">Residential</option>
                  <option value="commercial" className="bg-[#0a0a08]">Commercial</option>
                  <option value="hospitality" className="bg-[#0a0a08]">Hospitality</option>
                  <option value="mixed-use" className="bg-[#0a0a08]">Mixed-Use Development</option>
                  <option value="other" className="bg-[#0a0a08]">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="group">
                <label
                  htmlFor="message"
                  className="block text-xs font-sans tracking-[0.2em] uppercase text-warm-400/40 mb-3"
                >
                  Tell us about your vision
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-warm-400/15 pb-3 text-lg font-sans font-light text-warm-100 placeholder:text-warm-200/20 focus:outline-none focus:border-warm-400/40 transition-colors duration-500 resize-none"
                  placeholder="Brief description of your project..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="magnetic-btn w-full py-5 border border-warm-400/20 text-warm-100 font-sans text-sm tracking-[0.15em] uppercase hover:bg-warm-400/10 transition-all duration-600 ease-out-expo mt-4"
              data-cursor-hover
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
