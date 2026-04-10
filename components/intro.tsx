import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function Intro() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6">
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
        className="group absolute bottom-8 inset-x-0 mx-auto flex justify-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground cursor-pointer hover:text-foreground/80 transition-colors duration-300"
        aria-label="Scroll to content"
      >
        <span className="relative motion-safe:animate-bounce">
          <span>Scroll to navigate</span>
          <ChevronDown className="absolute left-full ml-1.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2" />
        </span>
      </a>
    </section>
  );
}
