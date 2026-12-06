import type { Metadata } from "next";
import { getSeoConfig, siteIdentity } from "@/src/config/seo";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/src/components/layout/header";
import { Footer } from "@/src/components/layout/footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"], weight: ["500", "600", "700"],
  style: ["normal", "italic"], variable: "--font-cormorant", display: "swap",
});

const seo = getSeoConfig();

export const metadata: Metadata = {
  title: { default: siteIdentity.fullName, template: "%s | Alquimia Jurídica" },
  description: siteIdentity.description,
  ...(seo.origin ? { metadataBase: new URL(seo.origin) } : {}),
  robots: { index: seo.indexable, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
