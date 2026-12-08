"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { siteData } from "@/data/siteData";
import { MagneticButton } from "@/components/ui/MagneticButton";

const contactSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre completo"),
  email: z.string().email("Ingresa un correo válido"),
  company: z.string().optional(),
  service: z.string().min(1, "Selecciona un área de interés"),
  message: z.string().min(10, "Cuéntanos brevemente tu proyecto (mínimo 10 caracteres)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(true);
    reset();
  };

  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-4 text-[#19F0A0]">Contacto</p>
          <h1 className="heading-1 text-[#E6F2EF]">Hablemos.</h1>
          <p className="mt-6 text-base leading-relaxed text-[#E6F2EF]/75">
            Cuéntanos sobre tu empresa, tus procesos o tu próximo producto digital. Te responderemos con una propuesta clara y sin relleno.
          </p>

          <div className="mt-10 space-y-4 border-t border-[#E6F2EF]/10 pt-8 text-sm text-[#E6F2EF]/80">
            <p>
              <span className="block text-xs uppercase tracking-wider text-[#E6F2EF]/50">Email</span>
              {siteData.brand.contact.email}
            </p>
            <p>
              <span className="block text-xs uppercase tracking-wider text-[#E6F2EF]/50">Teléfono</span>
              {siteData.brand.contact.phone}
            </p>
            <p>
              <span className="block text-xs uppercase tracking-wider text-[#E6F2EF]/50">Ubicación</span>
              {siteData.brand.contact.location}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#19F0A0]" />
                <h2 className="heading-3 mt-4 text-[#E6F2EF]">Mensaje recibido</h2>
                <p className="mt-2 text-sm text-[#E6F2EF]/75">
                  Gracias por escribirnos. Nuestro equipo se pondrá en contacto contigo muy pronto.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#19F0A0] underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/75">
                      Nombre *
                    </label>
                    <input
                      {...register("name")}
                      placeholder="Tu nombre"
                      className="w-full rounded-xl border border-[#E6F2EF]/15 bg-[#05090D] px-4 py-3 text-sm text-[#E6F2EF] outline-none focus:border-[#19F0A0]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/75">
                      Email *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="nombre@empresa.com"
                      className="w-full rounded-xl border border-[#E6F2EF]/15 bg-[#05090D] px-4 py-3 text-sm text-[#E6F2EF] outline-none focus:border-[#19F0A0]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/75">
                      Empresa
                    </label>
                    <input
                      {...register("company")}
                      placeholder="Nombre de tu empresa"
                      className="w-full rounded-xl border border-[#E6F2EF]/15 bg-[#05090D] px-4 py-3 text-sm text-[#E6F2EF] outline-none focus:border-[#19F0A0]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/75">
                      Interés *
                    </label>
                    <select
                      {...register("service")}
                      className="w-full rounded-xl border border-[#E6F2EF]/15 bg-[#05090D] px-4 py-3 text-sm text-[#E6F2EF] outline-none focus:border-[#19F0A0]"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="software">Desarrollo de software a la medida</option>
                      <option value="web">Diseño y desarrollo de sitios web</option>
                      <option value="seguridad">Sistemas de seguridad integrales</option>
                      <option value="pixnuby">Pixnuby Cloud Storage</option>
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.service.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/75">
                    Mensaje *
                  </label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Cuéntanos qué necesitas resolver..."
                    className="w-full rounded-xl border border-[#E6F2EF]/15 bg-[#05090D] px-4 py-3 text-sm text-[#E6F2EF] outline-none focus:border-[#19F0A0]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>
                  )}
                </div>

                <MagneticButton type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
