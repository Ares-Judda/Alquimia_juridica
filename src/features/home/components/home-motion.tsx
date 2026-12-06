"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HomeMotion({ children }: Readonly<{ children: ReactNode }>) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!scope.current) return;
    const root = scope.current;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroItems = root.querySelectorAll<HTMLElement>("[data-hero-reveal]");
      const crest = root.querySelector<HTMLElement>(".hero-crest");
      const intro = gsap.timeline({ defaults: { duration: 0.7, ease: "power2.out" } });
      // El contenido permanece legible incluso antes de iniciar las animaciones.
      intro.fromTo(heroItems, { y: 12 }, { y: 0, stagger: 0.09, clearProps: "transform" });
      if (crest) intro.fromTo(crest, { y: 9 }, { y: 0, clearProps: "transform" }, 0);


    });

    // El parallax se limita a pantallas amplias y dispositivos con puntero preciso.
    media.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const hero = root.querySelector<HTMLElement>(".hero-cinematic");
      const image = root.querySelector<HTMLElement>(".hero-image");
      if (!hero || !image) return;
      gsap.fromTo(image, { yPercent: 0, scale: 1.07 }, {
        yPercent: 4, scale: 1.07, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
    });

    return () => media.revert();
  }, { scope });

  return <main id="contenido" tabIndex={-1} ref={scope}>{children}</main>;
}
