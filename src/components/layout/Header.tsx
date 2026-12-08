"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const navLinks = [
  { label: "Servicios", href: "/servicios" },
  { label: "Pixnuby", href: "/productos/pixnuby" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Trabajos", href: "/trabajos" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "border-b border-[#E6F2EF]/10 bg-[#05090D]/80 py-3.5 backdrop-blur-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" aria-label="DP INTECH Inicio" className="relative z-50">
            <Logo variant="light" className="h-8 w-auto" />
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link-underline text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-[#19F0A0]" : "text-[#E6F2EF]/85 hover:text-[#E6F2EF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contacto"
              className="rounded-full border border-[#19F0A0]/60 bg-[#19F0A0]/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#19F0A0] transition-all duration-300 hover:bg-[#19F0A0] hover:text-[#05090D]"
            >
              Contacto
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6F2EF]/20 text-[#E6F2EF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-between bg-[#05090D] px-8 pb-12 pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden"
        style={{
          clipPath: mobileOpen ? "circle(150% at 92% 5%)" : "circle(0% at 92% 5%)",
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        <nav aria-label="Menú móvil" className="flex flex-col gap-6">
          {[...navLinks, { label: "Contacto", href: "/contacto" }].map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#E6F2EF] transition-transform duration-500 hover:text-[#19F0A0]"
              style={{
                transitionDelay: mobileOpen ? `${idx * 60}ms` : "0ms",
                transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-[#E6F2EF]/15 pt-6 text-sm text-[#E6F2EF]/65">
          <p className="eyebrow mb-2 text-[#19F0A0]">TECNOLOGÍA · INNOVACIÓN</p>
          <p>contacto@dpintech.com</p>
        </div>
      </div>
    </>
  );
}
