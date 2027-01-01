"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AUTHOR } from "@/lib/site";

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/#contact" },
];

const ThemeButton = () => {
  const { resolvedTheme, setTheme } = useTheme();
  // CSS picks the icon, so the server and the browser render the same HTML.
  return (
    <button
      type="button"
      className="theme-button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun aria-hidden="true" size={20} className="hidden dark:block" />
      <Moon aria-hidden="true" size={20} className="dark:hidden" />
    </button>
  );
};

const Navigation = () => {
  const menuRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = () => menuRef.current?.removeAttribute("open");

  const links = NAV_ITEMS.map((item) => (
    <li key={item.href}>
      <Link href={item.href} onClick={closeMenu}>
        {item.label}
      </Link>
    </li>
  ));

  return (
    <header className="site-header shell">
      <Link href="/" className="site-name">
        {AUTHOR}
      </Link>
      <div className="site-controls">
        <nav aria-label="Main" className="nav-wide">
          <ul>{links}</ul>
        </nav>
        <ThemeButton />
        <details
          ref={menuRef}
          className="nav-menu"
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            closeMenu();
            menuRef.current?.querySelector("summary")?.focus();
          }}
        >
          <summary>Menu</summary>
          <nav aria-label="Main">
            <ul>{links}</ul>
          </nav>
        </details>
      </div>
    </header>
  );
};

export default Navigation;
