"use client";

import { useEffect, useRef, useCallback, useState } from "react";

const SYNTAX_COUNT = 42;
const SCROLL_INFLUENCE = 0.8;
const FRICTION = 0.97;
const DRIFT = 0.06;
const REPEL_RADIUS = 170;
const REPEL_FORCE = 16;

const SYNTAX_TOKENS = [
  "const",
  "let",
  "function()",
  "=>",
  "return",
  "if () {}",
  "{ }",
  "[ ]",
  "</>",
  "useState()",
  "useEffect()",
  "await",
  "async",
  "map()",
  "props",
  "className",
  "interface",
  "type",
  "import",
];

interface SyntaxNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  label: string;
  size: number;
  alpha: number;
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<SyntaxNode[]>([]);
  const scrollVelocityRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const lastScrollRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const initParticles = useCallback((width: number, height: number) => {
    const particles: SyntaxNode[] = [];
    for (let i = 0; i < SYNTAX_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        label: SYNTAX_TOKENS[i % SYNTAX_TOKENS.length],
        size: 12 + Math.random() * 6,
        alpha: 0.24 + Math.random() * 0.24,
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

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.x = event.clientX;
      mouseRef.current.y = event.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    let lastTime = 0;
    const animate = (time: number) => {
      rafRef.current = requestAnimationFrame(animate);
      const dt = Math.min((time - lastTime) / 16, 4);
      lastTime = time;

      const sv = scrollVelocityRef.current;
      particles.forEach((p, i) => {
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        if (mouseRef.current.active) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS) {
            const force = ((REPEL_RADIUS - dist) / REPEL_RADIUS) * REPEL_FORCE;
            const nx = dx / (dist || 1);
            const ny = dy / (dist || 1);
            p.vx += nx * force * 0.08;
            p.vy += ny * force * 0.08;
          }
        }

        p.vx += sv.x * 0.02;
        p.vy += sv.y * 0.02;
        p.vx += (p.baseX - p.x) * 0.002;
        p.vy += (p.baseY - p.y) * 0.002;
        p.vx += Math.sin(time * 0.0005 + i) * DRIFT;
        p.vy += Math.cos(time * 0.0004 + i * 1.1) * DRIFT;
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

      particles.forEach((p) => {
        ctx.font = `${p.size}px ${"var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace"}`;
        ctx.fillStyle = `rgba(226, 232, 240, ${p.alpha})`;
        ctx.fillText(p.label, p.x, p.y);
      });
    };

    resize();
    lastScrollRef.current = window.scrollY;
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseout", handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseLeave);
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
