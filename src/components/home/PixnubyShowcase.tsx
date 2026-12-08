"use client";

import React, { useEffect, useRef } from "react";
import { Cloud, CheckCircle2 } from "lucide-react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function PixnubyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(".pixnuby-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: EASE_EXPO,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E6F2EF]/10 bg-[#0B1218] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#2A6BFF]/15 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 rounded-3xl border border-[#2A6BFF]/30 bg-[#05090D]/80 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-7">
            <span className="pixnuby-reveal eyebrow inline-flex items-center gap-2 rounded-full border border-[#2A6BFF]/40 bg-[#2A6BFF]/10 px-4 py-1.5 text-[#2A6BFF]">
              <Cloud className="h-3.5 w-3.5" />
              {siteData.pixnuby.badge}
            </span>

            <div className="pixnuby-reveal mt-6">
              <h2 className="font-[family-name:var(--font-jakarta)] text-4xl font-extrabold tracking-tight text-[#E6F2EF] sm:text-5xl">
                {siteData.pixnuby.name}
              </h2>
              <p className="eyebrow mt-2 text-[#19F0A0]">{siteData.pixnuby.tagline}</p>
            </div>

            <p className="pixnuby-reveal mt-6 text-xl font-semibold text-[#E6F2EF]">
              {siteData.pixnuby.headline}
            </p>
            <p className="pixnuby-reveal mt-4 text-base leading-relaxed text-[#E6F2EF]/75">
              {siteData.pixnuby.description}
            </p>

            <div className="pixnuby-reveal mt-8">
              <MagneticButton href="/productos/pixnuby" variant="primary">
                Descubrir Pixnuby
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="pixnuby-reveal rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-6 sm:p-8">
              <p className="eyebrow mb-5 text-[#0DB9B5]">Propuesta de valor</p>
              <ul className="space-y-4">
                {siteData.pixnuby.valueProps.map((prop) => (
                  <li key={prop} className="flex items-start gap-3 text-sm text-[#E6F2EF]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19F0A0]" />
                    <span>{prop}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-[#E6F2EF]/10 pt-5">
                <p className="text-xs uppercase tracking-[0.14em] text-[#E6F2EF]/50">
                  Mercado objetivo
                </p>
                <p className="mt-1 text-sm text-[#E6F2EF]/80">{siteData.pixnuby.targetMarket}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
