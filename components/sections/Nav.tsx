"use client";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label="Botree home" className={`block ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/botree-logo.svg" alt="Botree Software" width={124} height={29} className="h-[27px] w-auto" />
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      if (Math.abs(dy) > 6) { setHidden(dy > 0 && y > 120); lastY.current = y; }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const hide = hidden && !open;
  return (
    <header className={`sticky top-2 z-50 mx-2 mt-2 rounded-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${hide ? "-translate-y-[120%]" : "translate-y-0"} bg-paper/90 shadow-[0_1px_0_var(--color-line),0_10px_30px_-18px_rgba(11,7,18,.25)] backdrop-blur-md sm:top-3 sm:mx-3 sm:mt-3`}>
      <div className="flex h-[60px] items-center justify-between pl-5 pr-2.5 sm:pl-6">
        <div className="flex items-center gap-12">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.links.map((l) => <a key={l.label} href={l.href} className="text-[15px] text-text transition-colors hover:text-violet">{l.label}</a>)}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <a href="#prism" className="hidden rounded-[12px] px-3 py-2 text-[15px] transition-colors hover:bg-lilac-50 hover:text-violet md:block">Botree Prism</a>
          <Button location="nav" className="h-10! text-[14px]!">{nav.cta}</Button>
          <button className="grid h-10 w-10 place-items-center rounded-[12px] ring-1 ring-line-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>{open ? <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /> : <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-line px-5 pb-4 lg:hidden">
          {[...nav.links, { label: "Botree Prism", href: "#prism" }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-3.5 text-[17px] last:border-0">{l.label}<span aria-hidden className="text-muted">→</span></a>
          ))}
        </nav>
      )}
    </header>
  );
}
