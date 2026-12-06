"use client";

import { useEffect, useRef } from "react";
import { connectTheme } from "./theme-store";

const revealSelector = "main .catalog-hero .site-container > *, main .section-heading, main [data-motion], main article:not(:has(article)), main .detail-copy > h2, main .detail-list > li, main .detail-aside, main .catalog-controls, main details, footer [data-motion]";
const glowSelector = "[data-glow], .catalog-card, .service-card, .detail-aside";

export function SiteExperience() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(connectTheme, []);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const seen = new WeakSet<Element>();
    const observed = new Set<Element>();
    const running = new Map<Element, Animation>();
    let frame = 0;
    let scanFrame = 0;
    let pointerFrame = 0;
    let active: HTMLElement | null = null;
    let point: Pick<PointerEvent, "clientX" | "clientY" | "pointerType"> | null = null;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        observed.delete(entry.target);
        seen.add(entry.target);
        if (!reduced.matches && typeof entry.target.animate === "function" && !entry.target.contains(document.activeElement)) {
          // WAAPI no modifica clases ni atributos del HTML durante hidratación/streaming.
          const animation = entry.target.animate([{ translate: "0 12px" }, { translate: "0 0" }], { duration: 580, easing: "cubic-bezier(.22,.61,.36,1)" });
          running.set(entry.target, animation);
          const finish = () => { if (running.get(entry.target) === animation) running.delete(entry.target); };
          void animation.finished.then(finish, finish);
        }
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
    function scan() {
      scanFrame = 0;
      for (const element of observed) if (!element.isConnected) { observer.unobserve(element); observed.delete(element); }
      document.querySelectorAll<HTMLElement>(revealSelector).forEach(element => {
        // No animar el Hero nuevamente ni mover un bloque que contiene otras revelaciones.
        if (seen.has(element) || element.closest(".hero") || element.matches("article:has([data-motion], details, article, .detail-list, .section-heading)") || element.querySelector(revealSelector)) return;
        if (reduced.matches) { seen.add(element); return; }
        if (!observed.has(element)) { observed.add(element); observer.observe(element); }
      });
    }
    function updateProgress() {
      frame = 0;
      const root = document.scrollingElement;
      if (!root || !progress.current) return;
      const range = root.scrollHeight - root.clientHeight;
      progress.current.style.transform = `scaleX(${range > 0 ? Math.max(0, Math.min(1, root.scrollTop / range)) : 0})`;
    }
    function requestProgress() { if (!frame) frame = requestAnimationFrame(updateProgress); }
    function requestScan() { if (!scanFrame) scanFrame = requestAnimationFrame(scan); requestProgress(); }
    function clearGlow() {
      active?.removeAttribute("data-pointer-active");
      active?.style.removeProperty("--pointer-x");
      active?.style.removeProperty("--pointer-y");
      active = null;
    }
    function updatePointer() {
      pointerFrame = 0;
      const event = point;
      if (!event || reduced.matches || !pointer.matches || event.pointerType !== "mouse") { clearGlow(); return; }
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>(glowSelector) ?? null;
      if (target !== active) { clearGlow(); active = target; }
      if (!active) return;
      const rect = active.getBoundingClientRect();
      active.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      active.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
      active.setAttribute("data-pointer-active", "");
    }
    function move(event: PointerEvent) { if (!pointer.matches || reduced.matches) return; point = { clientX: event.clientX, clientY: event.clientY, pointerType: event.pointerType }; if (!pointerFrame) pointerFrame = requestAnimationFrame(updatePointer); }
    function leave() { point = null; clearGlow(); }
    function onScroll() { requestProgress(); if (point && !pointerFrame && pointer.matches && !reduced.matches) pointerFrame = requestAnimationFrame(updatePointer); }
    function cancelMotion() { running.forEach(animation => animation.cancel()); running.clear(); }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Node)) return;
      const target = event.target;
      running.forEach((animation, element) => { if (element.contains(target)) animation.cancel(); });
    }
    function onPreference() {
      clearGlow();
      if (reduced.matches) { observer.disconnect(); observed.clear(); cancelMotion(); }
      requestScan();
    }
    // Detecta contenido en streaming, filtros y navegación de App Router sin leer searchParams.
    const mutations = new MutationObserver(requestScan);
    mutations.observe(document.body, { childList: true, subtree: true });
    const sizes = new ResizeObserver(requestProgress);
    sizes.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", requestProgress, { passive: true });
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("focusin", onFocus);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    reduced.addEventListener("change", onPreference);
    pointer.addEventListener("change", onPreference);
    requestScan();
    return () => {
      observer.disconnect(); observed.clear(); cancelMotion(); mutations.disconnect(); sizes.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", requestProgress);
      document.removeEventListener("focusin", onFocus); document.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave); reduced.removeEventListener("change", onPreference); pointer.removeEventListener("change", onPreference);
      cancelAnimationFrame(frame); cancelAnimationFrame(scanFrame); cancelAnimationFrame(pointerFrame); clearGlow();
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true"><div ref={progress} /></div>;
}
