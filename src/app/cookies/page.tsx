import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de cookies" };

export default function CookiesPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <p className="eyebrow mb-4 text-[#19F0A0]">Legal</p>
        <h1 className="heading-2 text-[#E6F2EF]">Política de cookies</h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#E6F2EF]/75">
          <p>
            Este sitio web utiliza únicamente cookies técnicas esenciales para garantizar el correcto funcionamiento, la navegación fluida y la seguridad de la plataforma.
          </p>
          <p>
            Puedes configurar o deshabilitar las cookies desde las preferencias de tu navegador en cualquier momento.
          </p>
        </div>
      </div>
    </div>
  );
}
