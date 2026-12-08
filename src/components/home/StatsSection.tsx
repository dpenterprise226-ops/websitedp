"use client";

import React, { useEffect, useRef } from "react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-number").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#E6F2EF]/10 bg-[#0B1218] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {siteData.stats.map((stat) => (
            <div key={stat.label} className="border-l border-[#E6F2EF]/15 pl-6">
              <div className="font-[family-name:var(--font-jakarta)] text-4xl font-extrabold text-[#E6F2EF] sm:text-5xl">
                <span className="stat-number" data-target={stat.value}>
                  {stat.value}
                </span>
                <span className="text-[#19F0A0]">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm text-[#E6F2EF]/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
