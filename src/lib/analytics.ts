type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

// Push an event to the GTM dataLayer. Safe to call before GTM has loaded.
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}
