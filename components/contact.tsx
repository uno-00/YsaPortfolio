"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
          Get in touch
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-8 sm:text-3xl">
          Contact
        </h2>
        <div className="rounded-none border border-border bg-muted/30 p-8 sm:p-10 max-w-lg">
          <p className="text-muted-foreground mb-6">
            Reach out via email or use the form below.
          </p>
          <a
            href="mailto:ysrvictorio@gmail.com"
            className="text-foreground hover:text-accent transition-colors font-medium block mb-8"
          >
            ysrvictorio@gmail.com
          </a>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Your message"
                required
              />
            </div>
            <Button type="submit" disabled={submitted}>
              {submitted ? "Sent" : "Send message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
