"use client";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "light" | "violet";
const styles: Record<Variant, { btn: string; orb: string }> = {
  primary: { btn: "bg-ink text-white hover:bg-ink-3", orb: "bg-violet text-white" },
  secondary: { btn: "bg-paper text-ink ring-1 ring-inset ring-line-2 hover:ring-ink/40", orb: "bg-lilac-50 text-violet" },
  light: { btn: "bg-paper text-ink hover:bg-lilac-50", orb: "bg-violet text-white" },
  violet: { btn: "bg-violet text-white hover:bg-purple", orb: "bg-white/15 text-white" },
};

/** Rounded button with a small arrow "orb", after the V1 button system. */
export function Button({
  href = "#demo", children, variant = "primary", event = "demo_cta_click", location, className = "",
}: {
  href?: string; children: React.ReactNode; variant?: Variant; event?: AnalyticsEvent | null; location: string; className?: string;
}) {
  const s = styles[variant];
  return (
    <a
      href={href}
      onClick={() => event && track(event, { location, label: String(children) })}
      className={`group inline-flex h-11 items-center justify-between gap-4 rounded-[14px] pl-4 pr-1.5 text-[14.5px] font-medium transition-[background-color,box-shadow,color,transform] duration-200 active:scale-[0.98] ${s.btn} ${className}`}
    >
      <span>{children}</span>
      <span className={`grid h-8 w-8 place-items-center rounded-[10px] transition-transform duration-300 group-hover:rotate-[-45deg] ${s.orb}`} aria-hidden>
        <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </a>
  );
}
