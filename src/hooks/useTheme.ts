import { useEffect, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

export type Theme = "system" | "dark" | "light";

function getSystemTheme(): "dark" | "light" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(resolved: "dark" | "light") {
  document.documentElement.setAttribute("data-theme", resolved);
}

/**
 * Manages theme preference with system detection and localStorage persistence.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>("jwt-debugger-theme", "system");

  const resolved = theme === "system" ? getSystemTheme() : theme;

  // Apply theme on mount and when it changes
  useEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  // Listen for system theme changes when in "system" mode
  useEffect(() => {
    if (theme !== "system") return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      applyTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const cycleTheme = useCallback(() => {
    setTheme((prev) => {
      const order: Theme[] = ["system", "dark", "light"];
      const idx = order.indexOf(prev);
      return order[(idx + 1) % order.length];
    });
  }, [setTheme]);

  return { theme, resolved, setTheme, cycleTheme };
}
