import type { Status } from "@/content/site";

/** Rounded white "shell" on the canvas, as in the V1 system. */
export function Frame({ children, className = "", id, dark = false, label }: { children: React.ReactNode; className?: string; id?: string; dark?: boolean; label?: string }) {
  return (
    <section id={id} aria-label={label} className={`relative mx-2 mt-3 overflow-hidden rounded-[22px] sm:mx-3 sm:rounded-[28px] ${dark ? "bg-ink text-white" : "bg-paper"} ${className}`}>
      {children}
    </section>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

/** Bracketed mono eyebrow, V1 style: [ THE MARKET PROBLEM ] */
export function Tag({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] ${dark ? "text-lilac" : "text-violet"} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />
      <span>[ {children} ]</span>
    </p>
  );
}

export function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-mono text-[11px] font-medium uppercase tracking-[0.05em] ${className}`}>{children}</span>;
}

export function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`text-[34px] leading-[1.03] tracking-[-0.035em] sm:text-[44px] lg:text-[52px] ${className}`}>{children}</h2>;
}

const statusText: Record<Status, string> = { illustrative: "Illustrative sample data", pending: "Pending verification", placeholder: "Placeholder", approved: "" };

export function StatusBadge({ status, dark = false, className = "", label }: { status: Status; dark?: boolean; className?: string; label?: string }) {
  if (status === "approved") return null;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.04em] ${dark ? "bg-white/10 text-white/70" : "bg-canvas text-muted"} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />
      {label ?? statusText[status]}
    </span>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return <svg className={`mt-[5px] shrink-0 ${className}`} width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function Cross({ className = "" }: { className?: string }) {
  return <svg className={`mt-[5px] shrink-0 ${className}`} width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
}
