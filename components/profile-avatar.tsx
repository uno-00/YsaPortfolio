"use client";

import Image from "next/image";
import { useState } from "react";

export function ProfileAvatar() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
      <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-md">
        <span className="absolute inset-0 z-0 flex items-center justify-center bg-muted text-lg font-semibold text-muted-foreground sm:text-xl">
          YV
        </span>
        {!imgError && (
          <Image
            src="/profile.jpg"
            alt="Ysa Victorio"
            fill
            className="object-cover object-center z-10"
            sizes="96px"
            unoptimized
            onError={() => setImgError(true)}
          />
        )}
      </div>
    </div>
  );
}
