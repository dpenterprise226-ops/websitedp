import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { siteData } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="border-t border-[#E6F2EF]/12 bg-[#05090D] text-[#E6F2EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Contacto */}
          <div>
            <h3 className="eyebrow mb-6 text-[#19F0A0]">Contacto</h3>
            <ul className="space-y-3 text-sm text-[#E6F2EF]/75">
              <li>
                <a href={`mailto:${siteData.brand.contact.email}`} className="hover:text-[#19F0A0]">
                  {siteData.brand.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteData.brand.contact.phone}`} className="hover:text-[#19F0A0]">
                  {siteData.brand.contact.phone}
                </a>
              </li>
              <li>{siteData.brand.contact.location}</li>
            </ul>
            <div className="mt-6 flex gap-4">
              {siteData.brand.contact.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-wider text-[#E6F2EF]/60 transition-colors hover:text-[#19F0A0]"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explora */}
          <div>
            <h3 className="eyebrow mb-6 text-[#19F0A0]">Explora</h3>
            <ul className="space-y-3 text-sm text-[#E6F2EF]/75">
              <li>
                <Link href="/servicios" className="hover:text-[#19F0A0]">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/productos/pixnuby" className="hover:text-[#19F0A0]">
                  Pixnuby Cloud
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-[#19F0A0]">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="/trabajos" className="hover:text-[#19F0A0]">
                  Trabajos
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-[#19F0A0]">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Últimos artículos */}
          <div>
            <h3 className="eyebrow mb-6 text-[#19F0A0]">Últimos artículos</h3>
            <ul className="space-y-3 text-sm text-[#E6F2EF]/75">
              {siteData.blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="line-clamp-2 hover:text-[#19F0A0]">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Bio */}
          <div>
            <Logo variant="light" className="mb-5 h-7 w-auto" />
            <p className="text-sm leading-relaxed text-[#E6F2EF]/70">
              Desarrollamos soluciones tecnológicas a la medida: software, experiencias web, productos digitales y
              sistemas de seguridad integrales.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E6F2EF]/10 pt-8 text-xs text-[#E6F2EF]/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DP INTECH. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacidad" className="hover:text-[#E6F2EF]">
              Política de privacidad
            </Link>
            <Link href="/aviso-legal" className="hover:text-[#E6F2EF]">
              Aviso legal
            </Link>
            <Link href="/cookies" className="hover:text-[#E6F2EF]">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
