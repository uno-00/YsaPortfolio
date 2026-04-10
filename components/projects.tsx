import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Selected work
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-12 sm:text-4xl">
          Projects
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => {
            return (
              <article
                key={project.id}
                className={cn(
                  "group rounded-none border border-border bg-muted/20",
                  "transition-[transform,border-color,box-shadow,background-color] duration-300 ease-out",
                  "hover:scale-[1.02] hover:border-accent/60 hover:bg-muted/30 hover:shadow-[0_0_0_1px_hsl(var(--accent)/0.35),0_12px_40px_hsl(var(--accent)/0.12)]"
                )}
              >
                <div className="p-6">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed transition-colors duration-300 group-hover:text-foreground/80">
                    {project.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
