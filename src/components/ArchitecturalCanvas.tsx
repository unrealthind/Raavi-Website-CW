"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export default function ArchitecturalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const pointsRef = useRef<Point[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate architectural grid points
    const gridSpacing = 120;
    const points: Point[] = [];
    for (let x = 0; x < window.innerWidth + gridSpacing; x += gridSpacing) {
      for (let y = 0; y < window.innerHeight + gridSpacing; y += gridSpacing) {
        points.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          life: Math.random(),
        });
      }
    }
    pointsRef.current = points;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Draw lines between nearby points
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 0.002;

        // Soft boundary bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse influence
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200;
          p.x -= dx * force * 0.01;
          p.y -= dy * force * 0.01;
        }

        // Connect to nearby points
        for (let j = i + 1; j < points.length; j++) {
          const p2 = points[j];
          const ddx = p2.x - p.x;
          const ddy = p2.y - p.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);

          if (d < gridSpacing * 1.5) {
            const alpha = (1 - d / (gridSpacing * 1.5)) * 0.12;

            // Lines near mouse are brighter
            const midX = (p.x + p2.x) / 2;
            const midY = (p.y + p2.y) / 2;
            const mouseDist = Math.sqrt(
              (mx - midX) ** 2 + (my - midY) ** 2
            );
            const mouseInfluence = Math.max(0, 1 - mouseDist / 300);
            const finalAlpha = alpha + mouseInfluence * 0.15;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(191, 171, 146, ${finalAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw small dots at intersections
        const dotAlpha = 0.08 + Math.sin(p.life * 2) * 0.04;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(191, 171, 146, ${dotAlpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} id="architectural-canvas" />;
}
