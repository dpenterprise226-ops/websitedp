import type { Metadata } from "next";
import { Cloud, CheckCircle2 } from "lucide-react";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Pixnuby — Cloud Storage for Photographers",
  description: siteData.pixnuby.description,
};

export default function PixnubyPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-[#2A6BFF]/40 bg-[#2A6BFF]/10 px-4 py-1.5 text-[#2A6BFF]">
          <Cloud className="h-3.5 w-3.5" />
          {siteData.pixnuby.badge}
        </span>

        <h1 className="heading-1 mt-6 text-[#E6F2EF]">{siteData.pixnuby.name}</h1>
        <p className="eyebrow mt-3 text-[#19F0A0]">{siteData.pixnuby.tagline}</p>

        <p className="mt-8 max-w-3xl text-2xl font-semibold text-[#E6F2EF]">
          {siteData.pixnuby.headline}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#E6F2EF]/75 sm:text-lg">
          {siteData.pixnuby.description}
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#2A6BFF]/30 bg-[#0B1218] p-8">
            <h2 className="heading-3 text-[#E6F2EF]">Propuesta de valor</h2>
            <ul className="mt-6 space-y-4">
              {siteData.pixnuby.valueProps.map((prop) => (
                <li key={prop} className="flex items-start gap-3 text-sm text-[#E6F2EF]/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19F0A0]" />
                  <span>{prop}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8">
            <div>
              <h2 className="heading-3 text-[#E6F2EF]">Mercado objetivo</h2>
              <p className="mt-4 text-base leading-relaxed text-[#E6F2EF]/75">
                {siteData.pixnuby.targetMarket}
              </p>
            </div>
            <div className="mt-8">
              <MagneticButton href="/contacto" variant="primary">
                Solicitar acceso a Pixnuby
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
