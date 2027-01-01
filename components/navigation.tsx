"use client";

import { useRef } from "react";
import Link from "next/link";
import ThemeSwitch from "@/components/theme-switch";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AUTHOR } from "@/lib/site";

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog/" },
];
const CONTACT = { label: "Contact", href: "/#contact" };

const Navigation = () => {
  const sectionRef = useRef("");

  // The page can't scroll while the menu is open, so go to the chosen section
  // once it has closed.
  const scrollToSection = (event: Event) => {
    const section = document.getElementById(sectionRef.current);
    sectionRef.current = "";
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView();
  };

  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        <i aria-hidden="true" />
        {AUTHOR}
      </Link>
      <nav aria-label="Main" className="nav-wide">
        {NAV_ITEMS.map(({ label, href }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <ThemeSwitch />
      <Button asChild className="header-button header-contact">
        <Link href={CONTACT.href}>{CONTACT.label}</Link>
      </Button>
      <Sheet>
        <SheetTrigger asChild>
          <Button className="header-button nav-trigger">Menu</Button>
        </SheetTrigger>
        <SheetContent
          side="top"
          className="nav-sheet"
          aria-describedby={undefined}
          onCloseAutoFocus={scrollToSection}
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <nav aria-label="Menu">
            {[...NAV_ITEMS, CONTACT].map(({ label, href }) => (
              <SheetClose key={href} asChild>
                <Link
                  href={href}
                  onClick={() => {
                    sectionRef.current = href.split("#")[1] ?? "";
                  }}
                >
                  {label}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Navigation;
