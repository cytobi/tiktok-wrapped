export function trackEvent(name: string) {
  if (typeof window !== "undefined") {
    try {
      // Google Analytics (if configured)
      if (window.gtag) {
        window.gtag("event", name);
      }
    } catch (e) {
      console.error("Analytics error:", e);
    }
  }
}
