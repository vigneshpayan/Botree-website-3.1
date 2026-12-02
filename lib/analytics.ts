export type AnalyticsEvent =
  | "demo_cta_click"
  | "prism_interaction"
  | "product_explore"
  | "case_study_click"
  | "audience_select"
  | "outcome_select"
  | "stakeholder_select"
  | "problem_toggle"
  | "form_start"
  | "form_submit";

declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

/** Pushes to window.dataLayer, ready for Google Tag Manager or any CDP. */
export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...props, ts: Date.now() });
  if (process.env.NODE_ENV !== "production") console.debug("[track]", event, props);
}
