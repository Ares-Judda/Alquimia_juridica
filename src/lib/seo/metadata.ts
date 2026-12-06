import type { Metadata } from "next";
import { absoluteSiteUrl, getSeoConfig, siteIdentity } from "@/src/config/seo";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  home?: boolean;
};

export function createPageMetadata(input: PageMetadataInput): Metadata {
  const { origin, indexable } = getSeoConfig();
  const fullTitle = input.home ? siteIdentity.fullName : `${input.title} | ${siteIdentity.name}`;
  const canonical = origin ? absoluteSiteUrl(input.path, origin) : undefined;
  const images = origin ? [{ url: absoluteSiteUrl(siteIdentity.socialImage, origin), width: 1200, height: 630, alt: "Alquimia Jurídica — Abogados y Peritos" }] : undefined;
  return {
    title: input.home ? { absolute: fullTitle } : input.title,
    description: input.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: { index: indexable, follow: true },
    openGraph: {
      title: fullTitle,
      description: input.description,
      siteName: siteIdentity.name,
      locale: siteIdentity.locale,
      type: input.type ?? "website",
      ...(canonical ? { url: canonical } : {}),
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      ...(images ? { images: images.map(({ url, alt }) => ({ url, alt })) } : {}),
    },
  };
}
