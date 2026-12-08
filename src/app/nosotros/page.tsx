import type { Metadata } from "next";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: siteData.brand.introCopy,
};

export default function NosotrosPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow mb-4 text-[#19F0A0]">Sobre DP INTECH</p>
        <h1 className="heading-1 max-w-4xl text-[#E6F2EF]">
          {siteData.brand.introHeadline}
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#E6F2EF]/80">
          {siteData.brand.introCopy}
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {siteData.whyUs.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8"
            >
              <h2 className="heading-3 text-[#19F0A0]">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E6F2EF]/75">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <p className="eyebrow mb-4 text-[#0DB9B5]">Nuestra filosofía</p>
          <h2 className="heading-2 text-[#E6F2EF]">Cómo trabajamos</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.philosophy.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-6"
              >
                <span className="font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-[#19F0A0]">
                  {step.number}.
                </span>
                <h3 className="heading-3 mt-2 text-[#E6F2EF]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#E6F2EF]/75">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <MagneticButton href="/contacto" variant="primary">
            Trabajemos juntos
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
