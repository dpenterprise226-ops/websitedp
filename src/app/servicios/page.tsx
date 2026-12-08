import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Desarrollo de software a la medida, diseño y desarrollo de sitios web y sistemas de seguridad integrales en DP INTECH.",
};

export default function ServiciosPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow mb-4 text-[#19F0A0]">Nuestros servicios</p>
        <h1 className="heading-1 max-w-4xl text-[#E6F2EF]">
          Soluciones tecnológicas diseñadas para tu negocio.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[#E6F2EF]/75">
          {siteData.brand.introCopy}
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {siteData.services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8 transition-all duration-500 hover:border-[#19F0A0]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[#0DB9B5]">Servicio {service.number}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#19F0A0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h2 className="heading-3 mt-5 text-[#E6F2EF]">{service.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#E6F2EF]/75">
                  {service.shortDesc}
                </p>
              </div>
              <ul className="mt-8 space-y-2 border-t border-[#E6F2EF]/10 pt-6 text-xs text-[#E6F2EF]/70">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#19F0A0]" />
                    {f}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-[#E6F2EF]/12 bg-[#0B1218] p-10 text-center sm:p-14">
          <h2 className="heading-2 text-[#E6F2EF]">¿Necesitas una solución combinada?</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#E6F2EF]/75">
            Analizamos tu operación y diseñamos una arquitectura a la medida.
          </p>
          <div className="mt-8">
            <MagneticButton href="/contacto" variant="primary">
              Solicitar diagnóstico
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
