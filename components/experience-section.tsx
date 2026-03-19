"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";

type ExperienceItem = {
  title: string;
  subtitle: string;
  description: string;
  year: string;
  tags: string[];
};

const experiences: ExperienceItem[] = [
  {
    title: "IT Intern",
    subtitle: "KMA Business solutions OPC",
    description:
      "Internship focused on web development and digital presence. Designed and built the company website—structuring content, implementing responsive layouts, and delivering a professional online experience aligned with the organization’s brand.",
    year: "2026",
    tags: ["Web Development", "Company Website", "Responsive Design", "UI Implementation"],
  },
  {
    title: "Full Stack Developer",
    subtitle: "Byte Forward Hackathon National - The Final Pitch (Top 5)",
    description:
      "Advanced to the national finals of Byte Forward Hackathon, reaching Top 5 among competing teams nationwide. Pitched and presented a solution demonstrating technical excellence, innovation, and strong problem-solving capabilities.",
    year: "2025",
    tags: ["React", "Express", "Node.js", "MongoDB", "JavaScript", "REST API"],
  },
  {
    title: "Full Stack Developer",
    subtitle: "Byte Forward Hackathon North Luzon Leg (Champion)",
    description:
      "Champion winner at Byte Forward Hackathon North Luzon Leg. Built a full-stack application with real-time features and a polished user experience from concept to deployment.",
    year: "2025",
    tags: ["React", "Node.js", "Express", "MongoDB", "Real-time", "TailwindCSS"],
  },
  {
    title: "Full Stack Developer",
    subtitle: "GDG-HAU Hackathon 2025: Beyond the Limits - The AI Hack",
    description:
      "Participated in a competitive hackathon focused on AI innovation, developing a full-stack application that leverages artificial intelligence to solve real-world challenges. Built a scalable solution with modern web technologies, integrating AI capabilities seamlessly into the user experience.",
    year: "2025",
    tags: [
      "Next.js",
      "Firebase",
      "TypeScript",
      "React",
      "TailwindCSS",
      "AI Integration",
    ],
  },
  {
    title: "Full Stack Developer",
    subtitle: "School Capstone Project - AGILA",
    description:
      "Developed AGILA (Adaptive Gamified Interactive Learning Assessment), a comprehensive gamified learning assessment platform. Implemented real-time synchronization for competitive elements and adaptive learning paths to enhance student engagement and performance tracking.",
    year: "2024 - 2025",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "JavaScript",
      "Real-time Systems",
      "Gamification",
      "REST API",
    ],
  },
  {
    title: "Guest Speaker",
    subtitle: "ISTalk - School Tech Event",
    description:
      "Invited as a speaker to share insights and experiences about technology and hackathons. Presented strategies, technical skill development, and lessons learned from winning competitions.",
    year: "2025",
    tags: ["Public Speaking", "Tech Education", "Mentorship", "Knowledge Sharing"],
  },
];

export function ExperienceSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState<Set<number>>(() => new Set());
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  const items = useMemo(() => experiences, []);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisible((prev) => {
          const next = new Set(prev);
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const idx = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) next.add(idx);
          }
          return next;
        });
      },
      { root: null, threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <section id="experience" className="border-b border-border py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:items-start">
          <div className="relative">
            <div className="pointer-events-none absolute -top-10 -left-3 select-none text-7xl sm:text-8xl font-semibold tracking-tight text-foreground/5">
              EXP
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Career Log
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-6 sm:text-4xl">
              Experience
            </h2>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              A timeline of shipped work, wins, and leadership moments—built with
              the same care as my interfaces.
            </p>

            <div className="mt-8">
              <Link
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:text-foreground transition-colors duration-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-3 top-0 bottom-0 w-px bg-border/60" />
            <div className="flex flex-col gap-6">
              {items.map((item, idx) => {
                const isHovered = hovered === idx;
                const isVisible = visible.has(idx);

                return (
                  <div
                    key={`${item.title}-${item.subtitle}-${item.year}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    data-index={idx}
                    onMouseEnter={() => setHovered(idx)}
                    onMouseLeave={() => setHovered(null)}
                    className={cn(
                      "relative pl-10 transition-[transform,opacity,filter] duration-700 ease-out",
                      isVisible
                        ? "opacity-100 translate-y-0 blur-0"
                        : "opacity-0 translate-y-6 blur-[2px]"
                    )}
                    style={{ transitionDelay: `${Math.min(idx * 90, 300)}ms` }}
                  >
                    <div className="absolute left-[9px] top-7 h-3 w-3 rounded-sm bg-accent/80 shadow-[0_0_0_2px_hsl(var(--background)),0_0_18px_hsl(var(--accent)/0.35)]" />
                    <div
                      className={cn(
                        "rounded-xl border-2 bg-muted/20 p-6 transition-[border-color,box-shadow] duration-300 ease-out",
                        isHovered
                          ? "border-accent"
                          : "border-border hover:border-muted-foreground/40"
                      )}
                      style={
                        isHovered
                          ? {
                              boxShadow:
                                "0 0 0 2px hsl(var(--accent)), 0 0 24px hsl(var(--accent) / 0.25)",
                            }
                          : { boxShadow: "none" }
                      }
                    >
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <p className="text-lg font-semibold tracking-tight text-foreground">
                            {item.title}
                          </p>
                          <p
                            className={cn(
                              "mt-1 text-sm transition-colors duration-300",
                              isHovered ? "text-accent" : "text-muted-foreground"
                            )}
                          >
                            {item.subtitle}
                          </p>
                        </div>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground shrink-0 pt-1">
                          {item.year}
                        </p>
                      </div>

                      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] uppercase tracking-wider text-accent/90 bg-accent/10 border border-accent/20 rounded-sm px-2 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

