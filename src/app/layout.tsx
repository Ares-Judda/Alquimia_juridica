import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/src/components/layout/header";
import { Footer } from "@/src/components/layout/footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"], weight: ["500", "600", "700"],
  style: ["normal", "italic"], variable: "--font-cormorant", display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Alquimia Jurídica | Abogados y Peritos", template: "%s | Alquimia Jurídica" },
  description: "Servicios jurídicos y periciales. Conocimiento del derecho, análisis técnico y estrategia profesional.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${cormorant.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
