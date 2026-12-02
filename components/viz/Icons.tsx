const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const icons: Record<string, React.ReactNode> = {
  factory: <svg {...base}><path d="M3 21V10l5 3V10l5 3V6l3-2v17" /><path d="M16 21h5V8h-2" /><path d="M3 21h18" /></svg>,
  truck: <svg {...base}><path d="M2 6h11v10H2zM13 10h4l4 3v3h-8" /><circle cx="6" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>,
  warehouse: <svg {...base}><path d="M3 21V9l9-5 9 5v12" /><path d="M7 21v-8h10v8M7 17h10" /></svg>,
  person: <svg {...base}><circle cx="12" cy="7.5" r="3.5" /><path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" /></svg>,
  store: <svg {...base}><path d="M4 10v10h16V10" /><path d="M3 10l2-6h14l2 6c0 1.5-1.3 2.5-3 2.5S15 11.5 15 10c0 1.5-1.3 2.5-3 2.5S9 11.5 9 10c0 1.5-1.3 2.5-3 2.5S3 11.5 3 10Z" /><path d="M10 20v-4h4v4" /></svg>,
  shelf: <svg {...base}><path d="M4 3v18M20 3v18M4 9h16M4 15h16" /><path d="M7 6.5h3M13 12h4M7 18h5" /></svg>,
  moon: <svg {...base}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>,
  chart: <svg {...base}><path d="M3 21h18" /><path d="M6 17v-5M11 17V8M16 17v-7M21 5l-5 3-5-3-5 4" /></svg>,
  spark: <svg {...base}><path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z" /></svg>,
};
