import { createPageMetadata } from "@/lib/seo/metadata";
import { siteIdentity } from "@/config/seo";
import { OrganizationJsonLd } from "@/components/seo/structured-data";
import { HeroSection } from "@/features/home/components/hero-section";
import { HomeMotion } from "@/features/home/components/home-motion";
import { HomeSections } from "@/features/home/components/home-sections";

export const metadata = createPageMetadata({ title: siteIdentity.fullName, description: siteIdentity.description, path: "/", home: true });

export default function HomePage() {
  return <><OrganizationJsonLd /><HomeMotion><HeroSection /><HomeSections /></HomeMotion></>;
}
