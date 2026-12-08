"use client";

import React, { useEffect, useRef, useState } from "react";
import { registerGsap } from "@/lib/gsap";
import { siteData } from "@/data/siteData";

export function PhilosophyPinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap, ScrollTrigger } = registerGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=1800",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            siteData.philosophy.length - 1,
            Math.floor(self.progress * siteData.philosophy.length)
          );
          setActiveStep(idx);
        },
      });
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#E6F2EF]/10 bg-[#05090D] py-24 lg:flex lg:min-h-screen lg:items-center lg:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4 text-[#19F0A0]">Nuestra filosofía de trabajo</p>
            <h2 className="heading-2 text-[#E6F2EF]">
              Un aliado estratégico, no solo un proveedor.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#E6F2EF]/75">
              Acompañamos cada etapa con un método claro para convertir tus retos en resultados medibles.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {siteData.philosophy.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-2xl border p-6 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? "border-[#19F0A0] bg-[#0B1218] shadow-[0_0_30px_rgba(25,240,160,0.08)]"
                        : "border-[#E6F2EF]/10 bg-[#05090D] opacity-60 hover:opacity-90"
                    }`}
                  >
                    <span className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-[#19F0A0]">
                      {step.number}.
                    </span>
                    <h3 className="heading-3 mt-2 text-[#E6F2EF]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E6F2EF]/75">
                      {step.description}
                    </p>
                    <p className="mt-3 text-xs text-[#0DB9B5]">{step.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
