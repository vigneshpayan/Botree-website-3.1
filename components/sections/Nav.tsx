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

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M2 3.5 5 6.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      if (Math.abs(dy) > 6) { setHidden(dy > 0 && y > 120); lastY.current = y; setMenu(null); }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close an open dropdown on outside click or Escape.
  useEffect(() => {
    if (menu === null) return;
    const click = (e: MouseEvent) => { if (!bar.current?.contains(e.target as Node)) setMenu(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(null); };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); };
  }, [menu]);

  const hide = hidden && !open;
  return (
    <header ref={bar} className={`sticky top-2 z-50 mx-4 mt-4 rounded-[18px] bg-paper/85 shadow-[0_1px_0_rgba(230,226,218,.6),0_14px_34px_-20px_rgba(42,18,64,.35)] backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${hide ? "-translate-y-[130%]" : "translate-y-0"} sm:top-3 sm:mx-8 sm:mt-8`}>
      <div className="flex h-[64px] items-center justify-between gap-3 pl-4 pr-2.5 sm:pl-6">
        <div className="flex items-center gap-12">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.groups.map((g, k) => {
              const on = menu === k;
              return (
                <div key={g.label} className="relative" onMouseEnter={() => setMenu(k)} onMouseLeave={() => setMenu(null)}>
                  <button type="button" aria-expanded={on} aria-controls={`nav-menu-${k}`} onClick={() => setMenu(on ? null : k)}
                    className={`flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[15px] transition-colors hover:text-violet ${on ? "text-violet" : "text-text"}`}>
                    {g.label}<Chevron open={on} />
                  </button>
                  {on && (
                    <div id={`nav-menu-${k}`} className="absolute left-0 top-full pt-2">
                      <ul className="min-w-[220px] rounded-[14px] bg-paper p-1.5 shadow-[0_18px_40px_-18px_rgba(42,18,64,.35)] ring-1 ring-line">
                        {g.items.map((l) => (
                          <li key={l.label}>
                            <a href={l.href} onClick={() => setMenu(null)} className="block rounded-[10px] px-3 py-2.5 text-[15px] transition-colors hover:bg-lilac-50 hover:text-violet">{l.label}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button location="nav" className="h-10! whitespace-nowrap text-[14px]! sm:h-11! sm:text-[15px]!">{nav.cta}</Button>
          <button className="grid h-10 w-10 place-items-center rounded-[12px] ring-1 ring-line-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>{open ? <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /> : <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="max-h-[70svh] overflow-y-auto border-t border-line px-5 pb-4 lg:hidden">
          {nav.groups.map((g) => (
            <div key={g.label} className="border-b border-line py-3 last:border-0">
              <p className="t-caption text-muted">{g.label}</p>
              {g.items.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-2.5 text-[17px]">{l.label}<span aria-hidden className="text-muted">→</span></a>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
