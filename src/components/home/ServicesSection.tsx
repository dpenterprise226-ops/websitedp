"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".service-row").forEach((row) => {
        gsap.from(row.querySelectorAll(".service-text"), {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: EASE_EXPO,
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
          },
        });

        const media = row.querySelector(".service-media");
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              duration: 1.1,
              ease: EASE_EXPO,
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#E6F2EF]/10 bg-[#05090D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-[#19F0A0]">Nuestros servicios</p>
            <h2 className="heading-2 max-w-2xl text-[#E6F2EF]">
              Tecnología diseñada para cada desafío.
            </h2>
          </div>
          <MagneticButton href="/servicios" variant="secondary">
            Ver todos los servicios
          </MagneticButton>
        </div>

        <div className="space-y-24">
          {siteData.services.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={service.slug}
                className="service-row grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}>
                  <div className="service-media group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(25,240,160,0.16),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(42,107,255,0.22),transparent_55%)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                    <div className="relative flex h-full flex-col justify-between p-8">
                      <span className="font-[family-name:var(--font-jakarta)] text-5xl font-extrabold text-[#E6F2EF]/15">
                        {service.number}
                      </span>
                      <p className="max-w-xs text-xs uppercase tracking-[0.14em] text-[#E6F2EF]/50">
                        Placeholder: {service.imagePlaceholder}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? "lg:order-1" : ""}`}>
                  <span className="service-text eyebrow text-[#0DB9B5]">
                    Servicio {service.number}
                  </span>
                  <h3 className="service-text heading-3 mt-3 text-[#E6F2EF] sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="service-text mt-4 text-base leading-relaxed text-[#E6F2EF]/75">
                    {service.shortDesc}
                  </p>
                  <ul className="service-text mt-6 space-y-2.5 border-t border-[#E6F2EF]/10 pt-6">
                    {service.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-sm text-[#E6F2EF]/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#19F0A0]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="service-text group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#19F0A0] transition-colors hover:text-[#E6F2EF]"
                  >
                    <span>Ver más</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
