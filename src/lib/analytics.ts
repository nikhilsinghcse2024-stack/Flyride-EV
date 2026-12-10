type EventName =
  | 'cta_click'
  | 'form_submit'
  | 'calculator_use'
  | 'game_start'
  | 'game_complete'
  | 'whatsapp_click'
  | 'compare_toggle'
  | 'model_view';

export function trackEvent(
  eventName: EventName,
  payload: Record<string, string | number | boolean | undefined> = {}
): void {
  try {
    const detail = {
      event: eventName,
      timestamp: new Date().toISOString(),
      ...payload,
    };
    if (typeof window !== 'undefined') {
      const w = window as Window & { dataLayer?: unknown[] };
      if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push(detail);
      }
      window.dispatchEvent(new CustomEvent('flyrides:analytics', { detail }));
    }
  } catch {
    // Analytics should never break user interactions
  }
}

export function buildWhatsAppUrl(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
