"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate the text in
    tl.fromTo(
      textRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );

    // Animate the progress line
    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: function () {
          setProgress(Math.round(this.progress() * 100));
        },
      },
      "-=0.3"
    );

    // Fade out the loader
    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        onComplete();
      },
    });

    tl.set(loaderRef.current, { display: "none" });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="page-loader"
    >
      <div className="flex flex-col items-center gap-6">
        <div ref={textRef} className="text-center" style={{ opacity: 0 }}>
          <span className="font-serif text-3xl text-warm-100 tracking-tight">
            Raavi<span className="text-warm-400">.</span>
          </span>
        </div>
        <div className="w-48 h-px bg-warm-400/10 relative overflow-hidden">
          <div
            ref={lineRef}
            className="absolute inset-0 bg-warm-400/50"
            style={{ transformOrigin: "left", transform: "scaleX(0)" }}
          />
        </div>
        <span className="text-xs font-sans font-light tracking-[0.3em] text-warm-200/30 tabular-nums">
          {progress}%
        </span>
      </div>
    </div>
  );
}
