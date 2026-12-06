"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getServerTheme, getTheme, subscribeTheme, toggleTheme } from "./theme-store";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  return <button type="button" className="theme-toggle" aria-label="Tema oscuro" aria-pressed={theme === "dark"} onClick={toggleTheme} title={theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"}>
    <Sun className="theme-sun" size={19} strokeWidth={1.65} aria-hidden="true" />
    <Moon className="theme-moon" size={19} strokeWidth={1.65} aria-hidden="true" />
    <span className="theme-switch-label" aria-hidden="true">Tema</span>
  </button>;
}
