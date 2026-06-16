"use client";

import { useEffect, useState } from "react";

type Phase = "enter" | "idle" | "wipe" | "done";

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("enter");

  useEffect(() => {
    // Small delay so CSS is ready, then trigger the pop
    const t1 = setTimeout(() => setPhase("idle"), 80);
    // Start the wipe-clean animation
    const t2 = setTimeout(() => setPhase("wipe"), 2800);
    // Unmount after wipe is complete
    const t3 = setTimeout(() => setPhase("done"), 4000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  const isWiping = phase === "wipe";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        // The whole panel slides upward — the "cleaning" wipe motion
        transform: isWiping ? "translateY(-100%)" : "translateY(0)",
        transition: isWiping
          ? "transform 1100ms cubic-bezier(0.76, 0, 0.24, 1)"
          : "none",
      }}
    >
      {/* Green surface */}
      <div className="absolute inset-0 bg-brand" />

      {/* Subtle radial highlight — makes the surface look "glossy" */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(255,255,255,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Squeegee wiper edge — white bar that leads the upward sweep */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "3px",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 20%, white 50%, rgba(255,255,255,0.9) 80%, transparent 100%)",
          boxShadow: "0 0 16px 4px rgba(255,255,255,0.5)",
          opacity: isWiping ? 1 : 0,
          transition: "opacity 80ms",
        }}
      />

      {/* PONO logotype */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-4"
        style={{
          opacity: isWiping ? 0 : 1,
          transition: isWiping ? "opacity 150ms ease-in" : "none",
        }}
      >
        <span
          className="select-none text-white font-display font-bold tracking-tight"
          style={{
            fontSize: "clamp(5rem, 18vw, 12rem)",
            lineHeight: 1,
            animation:
              phase !== "enter"
                ? "splash-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) both"
                : "none",
          }}
        >
          PONO
        </span>

        {/* Tagline fades in after the pop */}
        <span
          className="text-white/70 text-sm tracking-[0.25em] uppercase font-sans"
          style={{
            animation:
              phase !== "enter"
                ? "splash-fade 0.7s ease-out 0.9s both"
                : "none",
          }}
        >
          Coming Soon
        </span>
      </div>
    </div>
  );
}
