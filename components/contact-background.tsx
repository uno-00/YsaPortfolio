"use client";

import { useEffect, useRef, useState } from "react";

const PARTICLE_COUNT = 86;
const CONNECT_DISTANCE = 155;
const DRIFT_X = 0.22;
const DRIFT_Y = 0.035;
const LINE_OPACITY = 0.10;
const DOT_OPACITY = 0.42;
const RIBBON_CENTER_Y = 0.58;
const RIBBON_BAND = 150;
const PAN_SPEED = 0.22;
const MOUSE_PULL = 0.0009;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function fnoise(x: number) {
  return (
    Math.sin(x * 0.9) * 0.55 +
    Math.sin(x * 1.7 + 10) * 0.25 +
    Math.sin(x * 3.9 + 30) * 0.12 +
    Math.sin(x * 7.2 + 70) * 0.08
  );
}

export function ContactBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();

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

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let t = 0;
    const mouse = { x: 0.5, y: 0.5, active: false };

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        radius: Math.random() * 1.2 + 0.8,
      }));
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouse.y = (e.clientY - rect.top) / Math.max(1, rect.height);
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const drawRibbon = () => {
      const centerY = height * RIBBON_CENTER_Y;
      const band = Math.min(RIBBON_BAND, height * 0.42);
      const phase = t * 0.014;
      const step = Math.max(10, Math.floor(width / 90));

      const top: Array<{ x: number; y: number }> = [];
      const bottom: Array<{ x: number; y: number }> = [];

      for (let x = -60; x <= width + 60; x += step) {
        const nx = (x / width) * 10 + phase;
        const ridge = (fnoise(nx) * 26 + fnoise(nx * 0.72 + 3) * 18) * 0.95;
        top.push({ x, y: centerY - band * 0.62 + ridge * 0.55 });
        bottom.push({ x, y: centerY + band * 0.28 + ridge * 0.95 });
      }

      const grad = ctx.createLinearGradient(0, centerY - band, 0, centerY + band);
      grad.addColorStop(0, "rgba(226,232,240,0.00)");
      grad.addColorStop(0.35, "rgba(226,232,240,0.08)");
      grad.addColorStop(0.52, "rgba(226,232,240,0.12)");
      grad.addColorStop(0.68, "rgba(226,232,240,0.07)");
      grad.addColorStop(1, "rgba(226,232,240,0.00)");

      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let layer = 0; layer < 3; layer++) {
        const ox = layer * 10;
        const oy = layer * 3;
        ctx.beginPath();
        ctx.moveTo(top[0].x + ox, top[0].y + oy);
        for (let i = 1; i < top.length; i++) ctx.lineTo(top[i].x + ox, top[i].y + oy);
        for (let i = bottom.length - 1; i >= 0; i--)
          ctx.lineTo(bottom[i].x + ox, bottom[i].y + oy);
        ctx.closePath();
        ctx.fillStyle = layer === 0 ? grad : "rgba(226,232,240,0.04)";
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "rgba(226,232,240,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bottom[0].x, bottom[0].y);
      for (let i = 1; i < bottom.length; i++) ctx.lineTo(bottom[i].x, bottom[i].y);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += PAN_SPEED;

      ctx.clearRect(0, 0, width, height);

      // ribbon first (gives “terrain/wave” feel behind the network)
      drawRibbon();

      const mx = (mouse.x - 0.5) * width;
      const my = (mouse.y - 0.5) * height;

      particles.forEach((p, i) => {
        p.vx += Math.sin(i * 0.7 + t * 0.01) * DRIFT_X + DRIFT_X * 0.5;
        p.vy += Math.cos(i * 0.5 + t * 0.012) * DRIFT_Y;

        if (mouse.active) {
          const dx = p.x - (width / 2 + mx * 0.12);
          const dy = p.y - (height / 2 + my * 0.12);
          const dist2 = dx * dx + dy * dy + 8000;
          p.vx += (-dx / dist2) * (width * MOUSE_PULL);
          p.vy += (-dy / dist2) * (height * MOUSE_PULL);
        }

        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECT_DISTANCE) {
            const alpha = (1 - dist / CONNECT_DISTANCE) * LINE_OPACITY;
            ctx.strokeStyle = `rgba(226, 232, 240, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${DOT_OPACITY})`;
        ctx.fill();
      });
    };

    resize();
    animate();
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={
        reducedMotion
          ? "absolute inset-0 w-full h-full pointer-events-none opacity-0 transition-opacity duration-300"
          : "absolute inset-0 w-full h-full pointer-events-none opacity-100 transition-opacity duration-300"
      }
      aria-hidden
    />
  );
}
