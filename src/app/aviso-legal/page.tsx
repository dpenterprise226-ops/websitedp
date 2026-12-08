import type { Metadata } from "next";

export const metadata: Metadata = { title: "Aviso legal" };

export default function AvisoLegalPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <p className="eyebrow mb-4 text-[#19F0A0]">Legal</p>
        <h1 className="heading-2 text-[#E6F2EF]">Aviso legal</h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#E6F2EF]/75">
          <p>
            El presente sitio web es titularidad de DP INTECH. Todos los contenidos, marcas, logotipos (incluyendo DP INTECH y PIXNUBY), textos y diseños están protegidos por la normativa vigente de propiedad intelectual.
          </p>
          <p>
            Queda prohibida la reproducción total o parcial sin autorización expresa por escrito.
          </p>
        </div>
      </div>
    </div>
  );
}
