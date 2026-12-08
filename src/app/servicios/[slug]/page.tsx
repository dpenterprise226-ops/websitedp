import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function generateStaticParams() {
  return siteData.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteData.services.find((s) => s.slug === slug);
  if (!service) return { title: "Servicio no encontrado" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteData.services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <Link
          href="/servicios"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6F2EF]/65 hover:text-[#19F0A0]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a servicios
        </Link>

        <p className="eyebrow mt-8 text-[#0DB9B5]">Servicio {service.number}</p>
        <h1 className="heading-1 mt-3 text-[#E6F2EF]">{service.title}</h1>

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-[#E6F2EF]/80">
          {service.fullDesc.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8 sm:p-10">
          <h2 className="heading-3 text-[#E6F2EF]">Qué incluye este servicio</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[#E6F2EF]/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19F0A0]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <MagneticButton href="/contacto" variant="primary">
            Cotizar este servicio
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
