"use client";

import { useEffect, useRef, useCallback, useState } from "react";

const PARTICLE_COUNT = 90;
const CONNECT_DISTANCE = 150;
const PARTICLE_RADIUS = 1.2;
const LINE_OPACITY = 0.14;
const DOT_OPACITY = 0.55;
const SCROLL_INFLUENCE = 0.8;
const FRICTION = 0.97;
const DRIFT = 0.15;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const scrollVelocityRef = useRef({ x: 0, y: 0 });
  const lastScrollRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        baseX: Math.random() * width,
        baseY: Math.random() * height,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();

    // Older browsers may not support addEventListener on MediaQueryList.
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }

    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = particlesRef.current;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      particles = initParticles(width, height);
      particlesRef.current = particles;
    };

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = currentScroll - lastScrollRef.current;
      lastScrollRef.current = currentScroll;
      scrollVelocityRef.current.y = delta * SCROLL_INFLUENCE;
      scrollVelocityRef.current.x = 0;
    };

    let lastTime = 0;
    const animate = (time: number) => {
      rafRef.current = requestAnimationFrame(animate);
      const dt = Math.min((time - lastTime) / 16, 4);
      lastTime = time;

      const sv = scrollVelocityRef.current;
      particles.forEach((p, i) => {
        p.vx += sv.x * 0.02;
        p.vy += sv.y * 0.02;
        p.vx += (p.baseX - p.x) * 0.002;
        p.vy += (p.baseY - p.y) * 0.002;
        p.vx += (Math.sin(time * 0.0005 + i) * DRIFT);
        p.vy += (Math.cos(time * 0.0004 + i * 1.1) * DRIFT);
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0 || p.x > width) p.vx *= -0.5;
        if (p.y < 0 || p.y > height) p.vy *= -0.5;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      });
      scrollVelocityRef.current.x *= 0.9;
      scrollVelocityRef.current.y *= 0.9;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECT_DISTANCE) {
            const alpha = (1 - dist / CONNECT_DISTANCE) * LINE_OPACITY;
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, PARTICLE_RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${DOT_OPACITY})`;
        ctx.fill();
      });
    };

    resize();
    lastScrollRef.current = window.scrollY;
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initParticles, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={
        reducedMotion
          ? "fixed inset-0 w-full h-full pointer-events-none opacity-0 transition-opacity duration-500"
          : "fixed inset-0 w-full h-full pointer-events-none dark:opacity-100 opacity-0 transition-opacity duration-500"
      }
      style={{ zIndex: 0 }}
      aria-hidden
    />
  );
}
