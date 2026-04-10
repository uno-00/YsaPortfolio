"use client";

import { useRef, useState, useEffect } from "react";
import { Layers } from "lucide-react";

const stackItems = [
  { name: "React / Next.js", level: 9 },
  { name: "Three.js / WebGL", level: 9 },
  { name: "TypeScript", level: 9 },
  { name: "Node.js", level: 8 },
  { name: "Framer Motion", level: 9 },
  { name: "React Native", level: 8 },
  { name: "Git / GitHub", level: 9 },
  { name: "Tailwind CSS", level: 8 },
  { name: "Express.js", level: 8 },
  { name: "MongoDB", level: 8 },
  { name: "PostgreSQL", level: 8 },
  { name: "Firebase", level: 8 },
  { name: ".NET", level: 8 },
];

function StackBar({
  name,
  level,
  isInView,
  index,
}: {
  name: string;
  level: number;
  isInView: boolean;
  index: number;
}) {
  const pct = (level / 10) * 100;
  return (
    <li className="group/stackrow py-3 first:pt-0 border-b border-border last:border-b-0 transition-all hover:border-foreground/20">
      <div className="flex items-center justify-between gap-4 mb-1.5">
        <span className="text-sm text-foreground">
          {name}
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {String(level).padStart(2, "0")}
        </span>
      </div>
      <div className="h-0.5 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-foreground/90 animate-pulse transition-[width,opacity,transform] duration-1200 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover/stackrow:opacity-100 group-hover/stackrow:scale-x-[1.01]"
          style={{
            width: isInView ? `${pct}%` : "0%",
            opacity: isInView ? 0.95 : 0.5,
            transitionDelay: `${index * 70}ms`,
            animationDuration: `${2200 + index * 60}ms`,
          }}
        />
      </div>
    </li>
  );
}

export function StackCard({ isHovered = false }: { isHovered?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group rounded-none border-2 bg-muted/30 p-6 sm:p-8 flex flex-col transition-[border-color,box-shadow] duration-300 ease-out cursor-default ${
        isHovered ? "border-accent" : "border-border hover:border-muted-foreground/40"
      }`}
      style={
        isHovered
          ? {
              boxShadow:
                "0 0 0 2px hsl(var(--accent)), 0 0 24px hsl(var(--accent) / 0.25)",
            }
          : { boxShadow: "none" }
      }
    >
      <div className={`flex items-center gap-2 mb-6 ${isHovered ? "text-accent" : ""}`}>
        <Layers className={`h-5 w-5 ${isHovered ? "text-accent" : "text-muted-foreground"}`} />
        <h3 className={`text-sm font-medium uppercase tracking-wider ${isHovered ? "text-accent" : "text-muted-foreground"}`}>
          Stack
        </h3>
      </div>
      <ul className="space-y-0">
        {stackItems.map((item, idx) => (
          <StackBar
            key={item.name}
            name={item.name}
            level={item.level}
            isInView={isInView}
            index={idx}
          />
        ))}
      </ul>
    </div>
  );
}
