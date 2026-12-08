"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { registerGsap, EASE_EXPO } from "@/lib/gsap";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ProjectsAndClients() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: EASE_EXPO,
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* Featured Projects */}
      <section className="bg-[#05090D] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-[#19F0A0]">Trabajos destacados</p>
              <h2 className="heading-2 text-[#E6F2EF]">Casos que generan impacto.</h2>
            </div>
            <MagneticButton href="/trabajos" variant="secondary">
              Ver portafolio
            </MagneticButton>
          </div>

          <div className="projects-grid grid gap-6 md:grid-cols-2">
            {siteData.projects.map((project) => (
              <Link
                key={project.slug}
                href="/trabajos"
                className="project-card group relative overflow-hidden rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8 transition-all duration-500 hover:border-[#19F0A0]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[#0DB9B5]">{project.category}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6F2EF]/15 text-[#E6F2EF] transition-all duration-300 group-hover:bg-[#19F0A0] group-hover:text-[#05090D]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="heading-3 mt-6 text-[#E6F2EF] transition-transform duration-500 group-hover:translate-x-1">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E6F2EF]/70">
                  {project.summary}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#E6F2EF]/10 pt-4 text-xs text-[#E6F2EF]/60">
                  <span>{project.client}</span>
                  <span className="font-semibold text-[#19F0A0]">{project.metrics}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Light Alternating Section: Client Logo Marquee */}
      <section className="bg-[#E6F2EF] py-20 text-[#05090D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow mb-10 text-center text-[#05090D]/60">
            Marcas que confían en nuestra tecnología
          </p>
        </div>

        <div className="marquee-wrapper overflow-hidden">
          <div className="animate-marquee flex items-center gap-16 px-8">
            {[...siteData.clients, ...siteData.clients].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="font-[family-name:var(--font-jakarta)] text-xl font-extrabold tracking-tight text-[#05090D]/40 transition-colors duration-300 hover:text-[#05090D] sm:text-2xl"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#05090D] py-28 text-center lg:py-36">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow mb-5 text-[#19F0A0]">Siguiente paso</p>
          <h2 className="heading-1 text-[#E6F2EF]">¿Hablamos de tu proyecto?</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#E6F2EF]/75 sm:text-lg">
            Cuéntanos qué necesitas automatizar, construir o proteger. Te respondemos con una propuesta clara y a la medida.
          </p>
          <div className="mt-10">
            <MagneticButton href="/contacto" variant="primary" className="animate-cta-pulse">
              Iniciar conversación
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
