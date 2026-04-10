export function About() {
  const tags = ["React • Next.js", "Node.js • TypeScript", "Full Stack"];

  return (
    <section id="about" className="border-b border-border py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Profile
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-8 sm:text-3xl">
          About
        </h2>
        <div className="rounded-none border border-border bg-muted/30 p-8 sm:p-10 max-w-3xl">
          <p className="text-foreground font-medium text-lg">Full Stack Developer</p>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
            Ysa Victorio
          </p>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I focus on building systems that are clear to use and straightforward to maintain. My work spans UI implementation, responsive layouts, and integrating frontends with APIs and backends.
            </p>
            <p>
              I care about typography, spacing, and content hierarchy so that interfaces feel intentional rather than cluttered. I’m also deepening my skills in full-stack development to ship complete products from database to UI.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-accent/15 text-accent px-3 py-1 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
