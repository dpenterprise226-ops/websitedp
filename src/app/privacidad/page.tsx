import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacidadPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <p className="eyebrow mb-4 text-[#19F0A0]">Legal</p>
        <h1 className="heading-2 text-[#E6F2EF]">Política de privacidad</h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#E6F2EF]/75">
          <p>
            En DP INTECH respetamos tu privacidad y protegemos los datos personales que nos proporcionas a través de nuestros formularios de contacto o canales de comunicación.
          </p>
          <p>
            Los datos recopilados se utilizan exclusivamente para responder a tus solicitudes de información, elaborar propuestas técnicas y prestar los servicios contratados. No cedemos ni vendemos datos a terceros.
          </p>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación o eliminación escribiendo a contacto@dpintech.com.
          </p>
        </div>
      </div>
    </div>
  );
}
