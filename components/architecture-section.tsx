"use client";

import { useState } from "react";
import {
  MapPin,
  Mail,
  Clock,
  Calendar,
  ExternalLink,
  Wifi,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { ProfileAvatar } from "./profile-avatar";
import { StackCard } from "./stack-card";
import { cn } from "@/lib/utils";

const profileTags = [
  { label: "React", accent: true },
  { label: "Next.js", accent: true },
  { label: "Node.js", accent: true },
  { label: "TypeScript", accent: true },
  { label: "Full Stack", accent: false },
];

type CardId = "profile" | "stack" | "contact" | "connect" | null;

export function ArchitectureSection() {
  const [hoveredCard, setHoveredCard] = useState<CardId>(null);

  return (
    <section id="about" className="border-b border-border py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] mb-16">
          <div className="transition-colors hover:text-foreground/95">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Architecture
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Inside The System
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed lg:pt-10 transition-colors hover:text-muted-foreground/90">
            A curated overview of my technical arsenal and professional footprint.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_0.95fr] lg:items-stretch">
          {/* Profile card */}
          <div
            className={cn(
              "rounded-2xl border-2 bg-muted/30 p-8 sm:p-10 flex flex-col min-h-[360px] sm:min-h-[380px] transition-colors duration-300 ease-out cursor-default",
              "border-border hover:bg-muted/40"
            )}
          >
            <div className="flex items-center gap-5 mb-6">
              <div className="relative shrink-0">
                <ProfileAvatar />
              </div>
              <div>
                <p
                  className={cn(
                    "text-xl sm:text-2xl font-semibold tracking-tight text-foreground"
                  )}
                >
                  Full Stack Developer
                </p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  Ysa Victorio
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                I focus on building systems that are clear to use and straightforward to maintain. My work spans UI implementation, responsive layouts, and integrating frontends with APIs and backends.
              </p>
              <p>
                I care about typography, spacing, and content hierarchy so that interfaces feel intentional rather than cluttered.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 cursor-default">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Open for contracts
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Available for freelance projects, consulting, and long-term collaborations.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profileTags.map((tag) => (
                <span
                  key={tag.label}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-all hover:scale-105 cursor-default border border-border",
                    tag.accent
                      ? "bg-muted/80 text-accent hover:bg-accent/15"
                      : "bg-muted/80 text-foreground hover:bg-muted"
                  )}
                >
                  {tag.label}
                </span>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-border grid grid-cols-3 gap-4">
              <div className="rounded-lg border border-border bg-muted/50 py-4 px-3 text-center transition-all hover:border-accent/50 hover:bg-muted">
                <p className="text-2xl font-semibold tabular-nums text-foreground">03</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">Years</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 py-4 px-3 text-center transition-all hover:border-accent/50 hover:bg-muted">
                <p className="text-2xl font-semibold tabular-nums text-foreground">12</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">Projects</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 py-4 px-3 text-center transition-all hover:border-accent/50 hover:bg-muted">
                <p className="text-2xl font-semibold tabular-nums text-foreground">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">Uptime</p>
              </div>
            </div>
          </div>

          <div
            onMouseEnter={() => setHoveredCard("stack")}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <StackCard isHovered={hoveredCard === "stack"} />
          </div>

          {/* Right column: Contact card + Connect card stacked */}
          <div className="flex flex-col gap-5">
            {/* Contact / Location card */}
            <div
              className={cn(
                "rounded-xl border-2 bg-muted/30 p-6 sm:p-8 flex flex-col relative transition-colors duration-300 ease-out cursor-default",
                "border-border hover:bg-muted/40"
              )}
            >
            <a
              href="mailto:ysrvictorio@gmail.com"
              className="absolute top-5 right-5 text-muted-foreground hover:opacity-80 transition-opacity"
              aria-label="Email"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
            <div className="flex items-start gap-3 mt-2">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground leading-snug">
                  Cabiao, Nueva Ecija Philippines 3107
                </p>
              </div>
            </div>
            <a
              href="mailto:ysrvictorio@gmail.com"
              className="flex items-center gap-3 mt-5 text-sm text-foreground hover:opacity-90 transition-opacity"
            >
              <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
              ysrvictorio@gmail.com
            </a>
            <div className="flex items-center gap-3 mt-4 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0" />
              <span>PHT (UTC+8)</span>
            </div>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Available Now</span>
            </div>
            <div className="mt-6 pt-5 border-t border-border">
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-xs uppercase tracking-wider text-muted-foreground shrink-0">
                  Remote
                </span>
                <div
                  className="flex flex-1 items-center justify-center gap-2 min-w-0"
                  aria-hidden
                >
                  <span className="h-px flex-1 max-w-[3rem] bg-gradient-to-r from-transparent via-border to-accent/50 rounded-full" />
                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/35 bg-accent/10 shadow-[0_0_12px_hsl(var(--accent)/0.25)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <span className="h-px flex-1 max-w-[3rem] bg-gradient-to-l from-transparent via-border to-accent/50 rounded-full" />
                </div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground shrink-0">
                  Hybrid
                </span>
              </div>
            </div>
            </div>

            {/* Connect card - separate */}
            <div
              className={cn(
                "rounded-xl border-2 bg-muted/30 p-6 flex flex-col transition-colors duration-300 ease-out cursor-default",
                "border-border hover:bg-muted/40"
              )}
            >
              <div className="flex items-center gap-2 mb-3">
                <Wifi className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Connect
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                Follow my journey and connect for collaborations.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/uno-00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground transition-all hover:opacity-90 hover:scale-110"
                  aria-label="GitHub profile (uno-00)"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/yv020804/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground transition-all hover:opacity-90 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 text-muted-foreground transition-all hover:opacity-90 hover:scale-110"
                  aria-label="Discord (ysav1)"
                  title="Discord: ysav1"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
