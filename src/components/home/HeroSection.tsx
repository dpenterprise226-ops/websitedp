"use client";

import React, { useEffect, useRef } from "react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 110,
        duration: 1.05,
        stagger: 0.12,
        ease: EASE_EXPO,
        delay: 1.05,
      });

      gsap.from(".hero-fade", {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: EASE_EXPO,
        delay: 1.35,
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          scale: 1,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05090D] pt-24 pb-20"
    >
      {/* Background visual / Video placeholder (1920x1080) */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 scale-110 will-change-transform"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(42,107,255,0.22),transparent_48%),radial-gradient(circle_at_20%_70%,rgba(25,240,160,0.14),transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(230,242,239,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,242,239,0.06) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05090D]/60 via-[#05090D]/40 to-[#05090D]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="hero-fade eyebrow mb-6 text-[#19F0A0]">{siteData.brand.tagline}</p>

        <h1 className="heading-1 max-w-5xl text-[#E6F2EF]">
          {siteData.brand.heroHeadline.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <span className="hero-line block">{line}</span>
            </span>
          ))}
        </h1>

        <p className="hero-fade mt-8 max-w-2xl text-base leading-relaxed text-[#E6F2EF]/75 sm:text-lg">
          {siteData.brand.heroSubtitle}
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="/contacto" variant="primary">
            Hablemos de tu proyecto
          </MagneticButton>
          <MagneticButton href="/servicios" variant="secondary">
            Explorar servicios
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6F2EF]/50">
          Scroll
        </span>
        <div className="h-10 w-[1px] overflow-hidden bg-[#E6F2EF]/20">
          <div className="animate-scroll-line h-full w-full bg-[#19F0A0]" />
        </div>
      </div>
    </section>
  );
}
