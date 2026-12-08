"use client";

import React, { useState } from "react";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

const categories = ["Todos", "Software", "Web", "Seguridad", "Producto"] as const;

export default function TrabajosPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Todos");

  const filtered =
    filter === "Todos"
      ? siteData.projects
      : siteData.projects.filter((p) => p.category === filter);

  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow mb-4 text-[#19F0A0]">Portafolio</p>
        <h1 className="heading-1 max-w-4xl text-[#E6F2EF]">Trabajos y productos.</h1>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                filter === cat
                  ? "bg-[#19F0A0] text-[#05090D]"
                  : "border border-[#E6F2EF]/20 text-[#E6F2EF]/75 hover:border-[#19F0A0]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <div
              key={project.slug}
              className="rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[#0DB9B5]">{project.category}</span>
                <span className="text-xs text-[#E6F2EF]/50">{project.year}</span>
              </div>
              <h2 className="heading-3 mt-5 text-[#E6F2EF]">{project.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E6F2EF]/75">{project.summary}</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#E6F2EF]/10 pt-4 text-xs">
                <span className="text-[#E6F2EF]/60">{project.client}</span>
                <span className="font-semibold text-[#19F0A0]">{project.metrics}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <MagneticButton href="/contacto" variant="primary">
            Quiero un proyecto similar
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
