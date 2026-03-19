"use client";

import { useState } from "react";
import {
  Search,
  Palette,
  Zap,
  CheckCircle2,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    title: "Discovery & Planning",
    short: "Understanding requirements and defining scope",
    detail:
      "Deep understanding of problems, user needs, and business objectives through stakeholder interviews and technical feasibility analysis.",
    tags: ["User Research", "Wireframing", "Technical Planning", "Stakeholder Alignment"],
    icon: Search,
  },
  {
    id: 2,
    title: "Design & Architecture",
    short: "Crafting the blueprint for success",
    detail:
      "Visual and structural design of the product. Information architecture, wireframes, and high-fidelity mockups aligned with goals and brand.",
    tags: ["UI Design", "Information Architecture", "Prototyping", "Design Systems"],
    icon: Palette,
  },
  {
    id: 3,
    title: "Development & Implementation",
    short: "Building with precision and speed",
    detail:
      "Clean, maintainable code following best practices. Incremental feature implementation with focus on performance and accessibility.",
    tags: ["React / Next.js", "APIs", "Code Review", "Documentation"],
    icon: Zap,
  },
  {
    id: 4,
    title: "Testing & Quality Assurance",
    short: "Ensuring reliability and performance",
    detail:
      "Rigorous testing across devices and scenarios. Performance, accessibility, and security checks before launch.",
    tags: ["Unit Testing", "E2E", "Performance", "Accessibility"],
    icon: CheckCircle2,
  },
  {
    id: 5,
    title: "Deployment & Iteration",
    short: "Launching and continuous improvement",
    detail:
      "Deploy to production with monitoring and rollback plans. Iterate based on feedback and metrics.",
    tags: ["CI/CD", "Monitoring", "Analytics", "Iteration"],
    icon: Rocket,
  },
];

export function ProcessMethodologySection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="process" className="border-b border-border py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 text-left">
          Development workflow
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-4 sm:text-4xl text-left">
          Process & Methodology
        </h2>
        <p className="text-muted-foreground text-left max-w-2xl mb-14 leading-relaxed">
          A systematic approach to building exceptional digital experiences, from concept to deployment.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => {
            const Icon = step.icon;
            const isHovered = hoveredId === step.id;
            const showExpanded = isHovered;

            return (
              <div
                key={step.id}
                className="relative"
                onMouseEnter={() => setHoveredId(step.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  className={cn(
                    "rounded-xl border-2 bg-muted/30 p-5 flex flex-col min-h-[240px] cursor-pointer overflow-hidden",
                    "transition-[border-color,box-shadow,background-color] duration-300 ease-out",
                    isHovered ? "border-accent" : "border-border hover:border-muted-foreground/40"
                  )}
                  style={
                    isHovered
                      ? {
                          boxShadow:
                            "0 0 0 2px hsl(var(--accent)), 0 0 32px hsl(var(--accent) / 0.35)",
                        }
                      : { boxShadow: "none" }
                  }
                >
                  {/* Vertical blue lines only when hovered */}
                  {isHovered && (
                    <div
                      className="absolute inset-y-0 left-0 w-0.5 bg-accent/60 pointer-events-none"
                      aria-hidden
                    />
                  )}
                  {isHovered && (
                    <div
                      className="absolute inset-y-0 right-0 w-0.5 bg-accent/60 pointer-events-none"
                      aria-hidden
                    />
                  )}

                  <div className="flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300 ease-out",
                        isHovered
                          ? "border-accent text-accent bg-accent/10"
                          : "border-muted-foreground/50 text-muted-foreground"
                      )}
                    >
                      {step.id}
                    </div>
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full border-2 mt-3 transition-all duration-300 ease-out",
                        isHovered
                          ? "border-accent text-accent"
                          : "border-muted-foreground/50 text-muted-foreground"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      className={cn(
                        "mt-3 font-semibold text-sm transition-all duration-300 ease-out",
                        isHovered ? "text-accent" : "text-foreground"
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground leading-snug">
                      {step.short}
                    </p>
                  </div>

                  {/* Inline expanded content - smooth height & opacity */}
                  <div
                    className={cn(
                  "grid transition-all duration-300 ease-out",
                  showExpanded ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
                )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="text-sm text-muted-foreground leading-relaxed text-left pt-2 border-t border-border/50">
                        {step.detail}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground transition-all duration-200 hover:border-accent hover:text-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
