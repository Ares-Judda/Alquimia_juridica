"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/src/config/navigation";
import styles from "./header.module.css";

export function Header() {
  const pathname = usePathname();
  const isCurrentPage = (href: string) => !href.includes("#") && (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)));
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }
    function handleResize() {
      if (window.innerWidth >= 1500) setIsOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <header className={`site-header ${styles.expandedNavigation}`}>
      <div className="header-inner">
        <Link href="/" className="brand" onClick={() => setIsOpen(false)}>
          <Image src="/logos/crest-transparent.webp" width={323} height={421} alt="" className="brand-crest" />
          <span className="brand-copy">
            <span className="brand-name">Alquimia Jurídica</span>
            <span className="brand-subtitle">Abogados y Peritos</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map(({ label, href }) => <Link key={href} href={href} aria-current={isCurrentPage(href) ? "page" : undefined}>{label}</Link>)}
        </nav>
        <Link className="button button-outline header-cta" href="/contacto">
          <CalendarDays size={19} aria-hidden="true" /> Solicitar consulta
        </Link>
        <button ref={toggleRef} type="button" className="menu-toggle" aria-label={isOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen((previous) => !previous)}>
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" hidden={!isOpen} aria-label="Navegación móvil">
        {navigation.map(({ label, href }) => <Link key={href} href={href} aria-current={isCurrentPage(href) ? "page" : undefined} onClick={() => setIsOpen(false)}>{label}</Link>)}
        <Link className="button button-gold" href="/contacto" onClick={() => setIsOpen(false)}>Solicitar consulta</Link>
      </nav>
    </header>
  );
}
