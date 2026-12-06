"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Menu, X, Scale, Fingerprint, BookOpen, Landmark } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { navigationGroups, isNavigationPath, type NavigationGroup } from "./navigation-content";
import styles from "./header.module.css";
import { ThemeToggle } from "../experience/theme-toggle";

const desktopQuery = "(min-width: 1200px)";
const groupIcons = { legal: Scale, forensic: Fingerprint, about: Landmark, knowledge: BookOpen };

function GroupPanel({ group, pathname, onNavigate, mobile }: { group: NavigationGroup; pathname: string; onNavigate: () => void; mobile: boolean }) {
  const Icon = groupIcons[group.id as keyof typeof groupIcons];
  return <div className={mobile ? styles.mobilePanel : styles.megaPanel}>
    <div className={styles.panelInner}>
      <div className={styles.panelIntro}>
        {Icon && <Icon size={31} strokeWidth={1.25} aria-hidden="true" />}
        <span className={styles.kicker}>Alquimia Jurídica / {group.label}</span>
        <p className={styles.panelTitle}>{group.title}</p>
        <p className={styles.panelDescription}>{group.description}</p>
        <Link className={styles.panelAction} href={group.href} onClick={onNavigate}>{group.action}<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className={`${styles.panelColumns} ${group.id === "forensic" ? styles.forensicColumns : ""}`}>
        {group.columns.map((column, index) => <div className={styles.panelColumn} key={index}>
          {column.map(section => <section className={styles.linkSection} key={section.title} aria-label={section.title}>
            <p className={styles.sectionLabel}>{section.title}</p>
            <ul>{section.links.map(link => <li key={link.href}>
              <Link href={link.href} onClick={onNavigate} className={styles.detailLink} aria-current={pathname === link.href ? "page" : undefined}>
                <span><span className={styles.linkTitle}>{link.label}</span>{link.description && <span className={styles.linkDescription}>{link.description}</span>}{link.note && <span className={styles.linkNote}>{link.note}</span>}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </li>)}</ul>
          </section>)}
        </div>)}
      </div>
    </div>
  </div>;
}

function HeaderNavigation({ pathname }: { pathname: string }) {
  const [desktopGroup, setDesktopGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const groupTriggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const isExpanded = desktopGroup !== null || mobileOpen;

  function closeAll() { setDesktopGroup(null); setMobileOpen(false); setMobileGroup(null); }
  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    function onChange() { setDesktopGroup(null); setMobileOpen(false); setMobileGroup(null); }
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!isExpanded) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setDesktopGroup(null); setMobileOpen(false); setMobileGroup(null);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (mobileOpen) { setMobileOpen(false); setMobileGroup(null); mobileToggle.current?.focus(); }
      else if (desktopGroup) { setDesktopGroup(null); groupTriggers.current[desktopGroup]?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [isExpanded, desktopGroup, mobileOpen]);

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) closeAll();
  }
  return <header ref={headerRef} onBlur={handleBlur} className={`site-header ${styles.header}`}>
    <div className={styles.utility}><div className={styles.utilityInner}>
      <span className={styles.signature}><span aria-hidden="true" className={styles.diamond}/> Derecho <span aria-hidden="true">·</span> Ciencia <span aria-hidden="true">·</span> Estrategia</span>
      <div><Link href="/nosotros/equipo" onClick={closeAll}>Equipo profesional</Link><span className={styles.utilityDivider} aria-hidden="true"/><Link href="/contacto" onClick={closeAll}>Contacto <ArrowUpRight size={12} aria-hidden="true"/></Link></div>
    </div></div>
    <div className={styles.mainBar}>
      <Link href="/" className={styles.brand} aria-label="Alquimia Jurídica, inicio" onClick={closeAll}>
        <Image src="/logos/crest-transparent.webp" width={323} height={421} sizes="48px" alt="" className={styles.crest}/>
        <span className={styles.brandCopy}><span className={styles.brandName}>Alquimia Jurídica</span><span className={styles.brandSubtitle}>Abogados y Peritos</span></span>
      </Link>
      <nav aria-label="Navegación principal" className={styles.desktopNav}>
        <Link className={styles.navLink} href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeAll}>Inicio</Link>
        {navigationGroups.map(group => {
          const active = group.paths.some(path => isNavigationPath(pathname, path));
          const open = desktopGroup === group.id;
          return <div key={group.id} className={styles.navGroup} onBlur={event => { if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setDesktopGroup(previous => previous === group.id ? null : previous); }}>
            <button ref={element => { groupTriggers.current[group.id] = element; }} type="button" className={styles.navLink} data-active={active || undefined} aria-expanded={open} aria-controls={`desktop-panel-${group.id}`} onClick={() => setDesktopGroup(previous => previous === group.id ? null : group.id)}>{group.label}<ChevronDown size={14} strokeWidth={1.7} aria-hidden="true"/></button>
            <div id={`desktop-panel-${group.id}`} hidden={!open} className={styles.disclosure}>{open && <GroupPanel group={group} pathname={pathname} onNavigate={closeAll} mobile={false}/>}</div>
          </div>;
        })}
      </nav>
      <Link href="/contacto" className={styles.consult} aria-current={pathname === "/contacto" ? "page" : undefined} onClick={closeAll}><CalendarDays size={17} strokeWidth={1.7} aria-hidden="true"/><span>Solicitar consulta</span><ArrowUpRight size={15} aria-hidden="true"/></Link>
      <ThemeToggle />
      <button type="button" ref={mobileToggle} className={styles.mobileToggle} aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => { setMobileOpen(previous => !previous); setMobileGroup(null); }}>
        <span>{mobileOpen ? "Cerrar" : "Menú"}</span>{mobileOpen ? <X size={22} aria-hidden="true"/> : <Menu size={22} aria-hidden="true"/>}
      </button>
    </div>
    <nav id="mobile-navigation" aria-label="Navegación móvil" className={styles.mobileNav} hidden={!mobileOpen}>
      <p className={styles.mobileHeading}>Explora Alquimia Jurídica</p>
      <Link href="/" className={styles.mobileLink} aria-current={pathname === "/" ? "page" : undefined} onClick={closeAll}>Inicio<ArrowRight size={18} aria-hidden="true"/></Link>
      {navigationGroups.map(group => <div key={group.id} className={styles.mobileGroup}>
        <button type="button" className={styles.mobileLink} data-active={group.paths.some(path => isNavigationPath(pathname,path)) || undefined} aria-expanded={mobileGroup === group.id} aria-controls={`mobile-panel-${group.id}`} onClick={() => setMobileGroup(previous => previous === group.id ? null : group.id)}>{group.label}<ChevronDown size={20} aria-hidden="true"/></button>
        <div id={`mobile-panel-${group.id}`} hidden={mobileGroup !== group.id}>{mobileGroup === group.id && <GroupPanel group={group} pathname={pathname} onNavigate={closeAll} mobile/>}</div>
      </div>)}
      <Link href="/contacto" className={styles.mobileContact} onClick={closeAll}><CalendarDays size={19} aria-hidden="true"/> Solicitar consulta <ArrowUpRight size={17} aria-hidden="true"/></Link>
    </nav>
  </header>;
}

export function Header() {
  const pathname = usePathname() ?? "/";
  return <HeaderNavigation key={pathname} pathname={pathname}/>;
}
