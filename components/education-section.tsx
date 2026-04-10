"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type EducationItem = {
  school: string;
  program: string;
  year: string;
  description: string;
};

const educationItems: EducationItem[] = [
  {
    school: "Exact College of Asia",
    program: "BS in Information Systems",
    year: "2022 - 2026",
    description:
      "Focused on systems analysis, software development, database design, and end-to-end solution building. Applied classroom concepts through technical projects and collaborative system work.",
  },
  {
    school: "Cabiao Senior High School",
    program: "Information Communication and Technology",
    year: "2020 - 2022",
    description:
      "Built a strong foundation in ICT through programming basics, productivity tools, and practical digital workflows that strengthened communication and problem-solving skills.",
  },
];

export function EducationSection() {
  const [visible, setVisible] = useState<Set<number>>(() => new Set());
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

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
  }, []);

  return (
    <section id="education" className="py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:items-start">
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Academic History
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-6 sm:text-4xl">
              Education
            </h2>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Formal training that shaped my technical fundamentals in systems,
              software development, and applied ICT practice.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-3 top-0 bottom-0 w-px bg-border/60" />
            <div className="flex flex-col gap-8">
              {educationItems.map((item, idx) => {
                const isVisible = visible.has(idx);

                return (
                  <div
                    key={`${item.school}-${item.program}-${item.year}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    data-index={idx}
                    className={cn(
                      "relative pl-10 transition-[transform,opacity,filter] duration-700 ease-out",
                      isVisible
                        ? "opacity-100 translate-y-0 blur-0"
                        : "opacity-0 translate-y-6 blur-[2px]"
                    )}
                    style={{ transitionDelay: `${Math.min(idx * 90, 300)}ms` }}
                  >
                    <span className="absolute left-3 top-[30px] h-px w-5 bg-border/70" aria-hidden />
                    <div className="absolute left-[9px] top-7 h-3 w-3 rounded-sm bg-accent/80 shadow-[0_0_0_2px_hsl(var(--background)),0_0_18px_hsl(var(--accent)/0.35)]" />
                    <div className="py-2">
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <p className="text-lg font-semibold tracking-tight text-foreground">
                            {item.school}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.program}
                          </p>
                        </div>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground shrink-0 pt-1">
                          {item.year}
                        </p>
                      </div>

                      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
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
