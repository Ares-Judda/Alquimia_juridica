import type { Metadata } from "next";
import { getSeoConfig, siteIdentity } from "../config/seo";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "../components/layout/header";
import { Footer } from "../components/layout/footer";
import "./globals.css";
import "./experience.css";
import { SiteExperience } from "../components/experience/site-experience";
import { themeBootstrap } from "../components/experience/theme-store";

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
    <html suppressHydrationWarning lang="es-MX" data-scroll-behavior="smooth" className={`${inter.variable} ${cormorant.variable}`}>
      <head><script id="alquimia-theme-init" dangerouslySetInnerHTML={{ __html: themeBootstrap }} /></head>
      <body>
        <SiteExperience />
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
