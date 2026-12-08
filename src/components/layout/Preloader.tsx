"use client";

import React, { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    const exitTimer = setTimeout(() => setPhase("exiting"), 950);
    const doneTimer = setTimeout(() => setPhase("done"), 1500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05090D] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === "exiting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <Logo symbolOnly className="h-14 w-14 animate-pulse" />
        <span className="eyebrow text-[#E6F2EF]/80">DP INTECH</span>
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#E6F2EF]/15">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#19F0A0] via-[#0DB9B5] to-[#2A6BFF] transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: phase === "loading" ? "scaleX(0.85)" : "scaleX(1)" }}
          />
        </div>
      </div>
    </div>
  );
}
