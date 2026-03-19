import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function Intro() {
  return (
    <section className="border-b border-border relative min-h-screen flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center text-center max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-5">
          Welcome
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Ysa Victorio
        </h1>
        <p className="mt-6 text-xl text-foreground/90 sm:text-2xl">
          Full Stack Developer
        </p>
        <p className="mt-3 text-muted-foreground text-sm sm:text-base max-w-md">
          I build responsive web systems and clean user interfaces.
        </p>
        <Button
          variant="outline"
          asChild
          className="mt-10 uppercase tracking-widest text-xs border-foreground/40 text-foreground hover:bg-foreground/10 px-8 py-6 rounded-sm"
        >
          <Link href="#about">Initialize</Link>
        </Button>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1.5 cursor-pointer hover:text-foreground/80 transition-colors duration-300"
        aria-label="Scroll to content"
      >
        Scroll to navigate
        <ChevronDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
