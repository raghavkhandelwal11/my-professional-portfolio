"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { setMotion, useMotion } from "@/lib/motion";
import { site } from "@/lib/site";

const links = [
  ["Story", "/#story"],
  ["Work", "/#work"],
  ["Lab", "/#lab"],
  ["Ask", "/#ask"],
  ["Skills", "/#skills"],
  ["Contact", "/#contact"],
] as const;

export function Header() {
  const motion = useMotion();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // The bar takes the tone of whatever is underneath it.
  useEffect(() => {
    const under = new Set<Element>();
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) under.add(e.target);
          else under.delete(e.target);
        }
        setDark(under.size > 0);
      },
      { rootMargin: "-32px 0px -95% 0px" },
    );
    document.querySelectorAll("[data-tone=dark]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <header className="bar" data-dark={dark || undefined} data-open={open || undefined}>
      <a className="skip" href="#main">Skip to content</a>
      <Link className="brand" href="/" onClick={() => setOpen(false)}>{site.name}</Link>
      <button ref={toggle} className="menu" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <button type="button" onClick={() => setMotion(!motion)}>{motion ? "Pause motion" : "Play motion"}</button>
      </nav>
    </header>
  );
}
