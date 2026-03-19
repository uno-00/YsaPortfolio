"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProjectImageProps {
  src: string;
  alt: string;
  title: string;
}

export function ProjectImage({ src, alt, title }: ProjectImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={cn(
          "aspect-video w-full rounded-lg border border-border bg-muted flex items-center justify-center text-muted-foreground/60 text-sm px-4"
        )}
      >
        {title}
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-t-lg border-b border-border bg-muted">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-top"
        sizes="(max-width: 640px) 100vw, 50vw"
        unoptimized
        onError={() => setError(true)}
      />
    </div>
  );
}
