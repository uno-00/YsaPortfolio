"use client";

import Link from "next/link";
import { Mail, Linkedin, MessageCircle } from "lucide-react";
import { Github } from "lucide-react";
import { ContactBackground } from "./contact-background";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative min-h-[75vh] flex flex-col justify-center px-6 py-24 sm:py-32 overflow-hidden border-t border-border scroll-mt-24"
    >
      <ContactBackground />
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/85"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl w-full">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-muted-foreground mb-4">
          Open for work
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground uppercase leading-[1.08]">
          Let&apos;s work
          <br />
          <span className="text-foreground">together</span>
        </h2>

        <p className="mt-6 text-sm text-muted-foreground max-w-md">
          I help teams ship clean, fast web products—from idea to launch. Tell me about your project; I usually reply within 24 hours.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/uno-00"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground/90 transition-all duration-300 hover:border-foreground/50 hover:opacity-100 hover:scale-105"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/yv020804/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground/90 transition-all duration-300 hover:border-foreground/50 hover:opacity-100 hover:scale-105"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:ysrvictorio@gmail.com"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground/90 transition-all duration-300 hover:border-foreground/50 hover:opacity-100 hover:scale-105"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <Link
          href="mailto:ysrvictorio@gmail.com"
          className="mt-8 inline-flex items-center justify-center rounded-md border-2 border-foreground/40 bg-foreground/5 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:bg-foreground/10 hover:border-foreground/60"
        >
          Get in touch
        </Link>
      </div>

      <a
        href="mailto:ysrvictorio@gmail.com"
        className="absolute bottom-8 right-8 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 text-foreground/70 transition-all duration-300 hover:opacity-100 hover:border-foreground/40"
        aria-label="Open chat / email"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </section>
  );
}
