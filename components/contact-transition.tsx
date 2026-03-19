"use client";

export function ContactTransition() {
  return (
    <div
      className="relative w-full overflow-hidden bg-black"
      style={{ minHeight: "clamp(80px, 12vh, 140px)" }}
      aria-hidden
    >
      {/* Horizontal blurred bar */}
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-16 sm:h-20 opacity-90"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(38,38,45,0.6) 15%, rgba(55,55,65,0.85) 50%, rgba(38,38,45,0.6) 85%, transparent 100%)",
          filter: "blur(8px)",
        }}
      />
      {/* Subtle vertical scan lines */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, transparent 1px, transparent 2px)",
          backgroundSize: "4px 100%",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, transparent 1px, transparent 3px)",
          backgroundSize: "24px 100%",
        }}
      />
    </div>
  );
}
