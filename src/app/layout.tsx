import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DP INTECH | Tecnología, Innovación y Soluciones Digitales",
    template: "%s | DP INTECH",
  },
  description:
    "Transformamos ideas y desafíos en soluciones tecnológicas que impulsan negocios: software a la medida, diseño web, sistemas de seguridad y Pixnuby.",
  openGraph: {
    title: "DP INTECH | Tecnología, Innovación y Soluciones Digitales",
    description:
      "Desarrollo de software a la medida, diseño y desarrollo web, sistemas de seguridad integrales y productos digitales como Pixnuby.",
    type: "website",
    locale: "es_ES",
    siteName: "DP INTECH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DP INTECH",
    description:
      "Empresa especializada en desarrollo de software a la medida, diseño y desarrollo web, sistemas de seguridad integrales y productos digitales.",
    email: "contacto@dpintech.com",
  };

  return (
    <html lang="es" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#05090D] text-[#E6F2EF] antialiased selection:bg-[#19F0A0] selection:text-[#05090D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Preloader />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
