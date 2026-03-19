"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const expertiseCards = [
  {
    title: "Frontend Engineering",
    description:
      "Expert in crafting responsive, interactive user interfaces with React, Next.js, and modern CSS frameworks. I build fast, accessible, and visually stunning experiences that users love.",
  },
  {
    title: "Backend Development",
    description:
      "Skilled in building scalable server-side applications with Node.js, Express, and RESTful APIs. I architect robust systems that handle complex business logic and high traffic efficiently.",
  },
  {
    title: "Database & APIs",
    description:
      "Proficient in designing and managing databases with MongoDB and PostgreSQL. I create efficient data models and optimize queries for performance and reliability.",
  },
  {
    title: "UI/UX Design",
    description:
      "Creating intuitive, user-centered designs that balance aesthetics with functionality. I transform complex requirements into clean, engaging interfaces that enhance user experience.",
  },
];

export function ExpertiseSection() {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <section id="expertise" className="border-b border-border py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 text-center sm:text-left">
          Full stack mastery
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-6 sm:text-4xl text-center sm:text-left">
          Expertise
        </h2>
        <p className="text-muted-foreground max-w-3xl mb-14 leading-relaxed text-center sm:text-left">
          Proficient in building end-to-end solutions from pixel-perfect interfaces to robust server architectures. Specialized in creating seamless, scalable applications that deliver exceptional user experiences.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseCards.map((card) => {
            const isHovered = hoveredTitle === card.title;
            return (
              <div
                key={card.title}
                className={cn(
                  "rounded-xl border-2 bg-muted/30 p-6 flex flex-col min-h-[200px] transition-[border-color,box-shadow] duration-300 ease-out cursor-default",
                  isHovered ? "border-accent" : "border-border hover:border-muted-foreground/40"
                )}
                style={
                  isHovered
                    ? {
                        boxShadow:
                          "0 0 0 2px hsl(var(--accent)), 0 0 24px hsl(var(--accent) / 0.25)",
                      }
                    : { boxShadow: "none" }
                }
                onMouseEnter={() => setHoveredTitle(card.title)}
                onMouseLeave={() => setHoveredTitle(null)}
              >
                <h3
                  className={cn(
                    "font-semibold tracking-tight text-lg transition-colors duration-300",
                    isHovered ? "text-accent" : "text-foreground"
                  )}
                >
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
