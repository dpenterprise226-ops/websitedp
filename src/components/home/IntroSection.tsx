"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(".intro-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: EASE_EXPO,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#E6F2EF]/10 bg-[#05090D] py-24 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center lg:px-10">
        <div className="lg:col-span-6">
          <p className="intro-reveal eyebrow mb-4 text-[#19F0A0]">Propósito</p>
          <h2 className="intro-reveal heading-2 text-[#E6F2EF]">
            {siteData.brand.introHeadline}
          </h2>
          <p className="intro-reveal mt-6 text-xl font-medium text-[#0DB9B5]">
            {siteData.brand.introSubcopy}
          </p>
        </div>

        <div className="lg:col-span-6 lg:pl-10">
          <p className="intro-reveal text-base leading-relaxed text-[#E6F2EF]/75 sm:text-lg">
            {siteData.brand.introCopy}
          </p>
          <Link
            href="/nosotros"
            className="intro-reveal group mt-8 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#E6F2EF] transition-colors hover:text-[#19F0A0]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6F2EF]/25 transition-all duration-300 group-hover:rotate-90 group-hover:border-[#19F0A0] group-hover:bg-[#19F0A0] group-hover:text-[#05090D]">
              <Plus className="h-4 w-4" />
            </span>
            <span>Conoce más sobre DP INTECH</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
