import { createPageMetadata } from "@/src/lib/seo/metadata";
import { siteIdentity } from "@/src/config/seo";
import { OrganizationJsonLd } from "@/src/components/seo/structured-data";
import { HeroSection } from "@/src/features/home/components/hero-section";
import { HomeMotion } from "@/src/features/home/components/home-motion";
import { HomeSections } from "@/src/features/home/components/home-sections";

export const metadata = createPageMetadata({ title: siteIdentity.fullName, description: siteIdentity.description, path: "/", home: true });

export default function HomePage() {
  return <><OrganizationJsonLd /><HomeMotion><HeroSection /><HomeSections /></HomeMotion></>;
}
