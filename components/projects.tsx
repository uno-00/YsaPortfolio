import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectImage } from "./project-image";

const projectCategory: Record<string, string> = {
  rekomendito: "UI/UX Design",
  lapis: "Development",
  agila: "Development",
};

export function Projects() {
  return (
    <section id="projects" className="border-b border-border py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Selected work
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-12 sm:text-4xl">
          Projects
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => {
            const href = project.live ?? project.github;
            const category = projectCategory[project.id] ?? "Project";

            return (
              <article
                key={project.id}
                className={cn(
                  "rounded-2xl border border-border bg-muted/20 overflow-hidden",
                  "transition-transform duration-300 ease-out hover:scale-[1.01]"
                )}
              >
                <div className="relative">
                  {href && (
                    <Link
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur transition-transform duration-300 hover:scale-105"
                      aria-label={`Open ${project.title}`}
                    >
                      <ExternalLink className="h-4 w-4 text-foreground" />
                    </Link>
                  )}
                  <div className="transition-transform duration-500 ease-out hover:scale-[1.01]">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                    />
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {category}
                  </p>
                  <h3 className="mt-2 text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] uppercase tracking-wider text-muted-foreground bg-foreground/5 border border-border rounded-sm px-2 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
