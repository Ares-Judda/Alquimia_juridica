import { HeroSection } from "@/src/features/home/components/hero-section";
import { HomeMotion } from "@/src/features/home/components/home-motion";
import { HomeSections } from "@/src/features/home/components/home-sections";

export default function HomePage() {
  return <HomeMotion><HeroSection /><HomeSections /></HomeMotion>;
}
