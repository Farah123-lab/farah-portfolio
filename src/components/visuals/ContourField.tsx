"use client";

import { useEffect, useRef } from "react";

/*
  The hero's signature visual: flowing contour lines, half farm-field map,
  half data chart. They bend gently around the mouse pointer.
  Drawn on a <canvas> for speed; pauses when off-screen; static when the
  visitor prefers reduced motion.
*/
export function ContourField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let t = 0;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Smooth "terrain" built from layered sine waves
    const terrain = (x: number, i: number, time: number) =>
      Math.sin(x * 0.0042 + time * 0.6 + i * 0.32) * 22 +
      Math.sin(x * 0.011 - time * 0.4 + i * 0.6) * 9 +
      Math.cos(x * 0.0021 + i * 0.18 + time * 0.25) * 30;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      const lines = Math.max(18, Math.round(height / 26));
      const gap = height / lines;
      const step = width < 640 ? 14 : 10;

      for (let i = 0; i <= lines + 2; i++) {
        const baseY = i * gap - gap;
        // Lines in the middle glow amber, outer lines fade to grey-green
        const centre = 1 - Math.abs(i / lines - 0.55) * 2;
        const isHighlight = i % 6 === 3;
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          let y = baseY + terrain(x, i, t);
          // Push lines away from the pointer like a gentle hill
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = 170;
          if (dist < radius) {
            const force = (1 - dist / radius) ** 2;
            y += (dy >= 0 ? 1 : -1) * force * 38;
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        if (isHighlight) {
          ctx.strokeStyle = `rgba(242, 169, 59, ${0.18 + Math.max(centre, 0) * 0.4})`;
          ctx.lineWidth = 1.2;
        } else {
          ctx.strokeStyle = `rgba(150, 190, 170, ${0.05 + Math.max(centre, 0) * 0.12})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    };

    const loop = () => {
      if (!running) return;
      t += 0.006;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    let io: IntersectionObserver | undefined;
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      io = new IntersectionObserver(([entry]) => {
        const shouldRun = entry.isIntersecting;
        if (shouldRun && !running) {
          running = true;
          loop();
        } else if (!shouldRun) {
          running = false;
          cancelAnimationFrame(frame);
        }
      });
      io.observe(canvas);
      loop();
    }

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`h-full w-full ${className}`} />;
}
