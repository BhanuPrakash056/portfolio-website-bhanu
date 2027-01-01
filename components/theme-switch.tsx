"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_COLOR, THEME_KEY, type Theme } from "@/lib/theme";

const setTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
};

/** The new theme opens out of the button as a block. See app/globals.css. */
const ThemeSwitch = () => {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) {
      setTheme(theme);
      return;
    }
    const { top, right, bottom, left } =
      event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--switch",
      `${top}px ${root.clientWidth - right}px ${window.innerHeight - bottom}px ${left}px`
    );
    document.startViewTransition(() => setTheme(theme));
  };

  return (
    <button
      type="button"
      className="theme-switch"
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      onClick={toggle}
    >
      <Moon aria-hidden="true" />
      <Sun aria-hidden="true" />
    </button>
  );
};

export default ThemeSwitch;
