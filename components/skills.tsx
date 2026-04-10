import { cn } from "@/lib/utils";

const expertiseCards = [
  {
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible interfaces with React, Next.js, and Tailwind. I focus on clear layouts, performance, and maintainable components.",
    highlight: false,
  },
  {
    title: "Backend Development",
    description:
      "Server-side logic and APIs with Node.js and REST. I work on structure and clarity so systems scale without unnecessary complexity.",
    highlight: true,
  },
  {
    title: "Database & APIs",
    description:
      "Data modeling and integration with MongoDB and REST APIs. I care about consistent contracts and straightforward query patterns.",
    highlight: false,
  },
  {
    title: "UI & Systems",
    description:
      "Typography, spacing, and hierarchy so interfaces feel intentional. From design to implementation, I keep the user path clear.",
    highlight: false,
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Full stack focus
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-4 sm:text-3xl">
          Expertise
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Proficient in building end-to-end solutions from interfaces to APIs and data. Focused on clarity and maintainability.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertiseCards.map((card) => (
            <div
              key={card.title}
              className={cn(
                "rounded-none border p-6 bg-muted/30 transition-colors",
                card.highlight
                  ? "border-accent border-l-4 border-l-accent"
                  : "border-border hover:border-muted-foreground/30"
              )}
            >
              <h3
                className={cn(
                  "font-semibold tracking-tight",
                  card.highlight ? "text-accent" : "text-foreground"
                )}
              >
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
