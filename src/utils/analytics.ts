declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Safely sends a custom event to Google Analytics 4 when gtag is available.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
