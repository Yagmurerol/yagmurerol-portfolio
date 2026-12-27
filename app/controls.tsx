"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Menu, Moon, Sun } from "lucide-react";
import type { Lang } from "./content";
import SectionIcon from "./section-icon";

export function SetLang({ lang }: { lang: Lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

export function ThemeButton({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={label} title={label}>
      <Sun size={18} className="sun" aria-hidden="true" />
      <Moon size={18} className="moon" aria-hidden="true" />
    </button>
  );
}

export function MobileMenu({ items, label }: { items: string[][]; label: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="mobile-menu" ref={ref} onKeyDown={(e) => e.key === "Escape" && ref.current?.removeAttribute("open")}>
      <summary aria-label={label}><Menu size={20} aria-hidden="true" /></summary>
      <nav aria-label={label}>
        {items.map(([href, text]) => (
          <a key={href} href={href} onClick={() => ref.current?.removeAttribute("open")}><SectionIcon href={href} /> {text}</a>
        ))}
      </nav>
    </details>
  );
}

export function CopyEmail({ email, labels }: { email: string; labels: { copy: string; copied: string; copyFailed: string } }) {
  const [text, setText] = useState(labels.copy);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setText(labels.copied);
    } catch {
      setText(labels.copyFailed);
    }
    setTimeout(() => setText(labels.copy), 2500);
  }
  return (
    <button type="button" className="button secondary" onClick={copy}>
      <Copy size={16} aria-hidden="true" /> <span aria-live="polite">{text}</span>
    </button>
  );
}
