// ─── USER TRACKING SERVICE ──────────────────────────────────────────────────
// This service handles client-side event reporting to the backend tracking API.

export type RPEvent = 
  | 'DISCLAIMER_ACCEPTED'
  | 'CALCULATION_EXECUTED'
  | 'AFFILIATE_LINK_CLICKED'
  | 'SYSTEM_ACCESS_GRANTED'
  | 'PAGE_VIEW'

interface TrackParams {
  event: RPEvent;
  metadata?: Record<string, any>;
}

/**
 * Pings the tracking API with a specific event.
 * Uses sendBeacon for non-blocking persistence.
 */
export async function trackEvent({ event, metadata = {} }: TrackParams) {
  const payload = {
    event,
    metadata,
    timestamp: new Date().toISOString(),
    pathname: window.location.pathname,
    userAgent: navigator.userAgent,
    referrer: document.referrer,
  };

  try {
    // We use fetch with keepalive: true for reliable reporting
    await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[TRACKING] Event: ${event}`, payload);
    }
  } catch (error) {
    console.error('[TRACKING_ERROR]', error);
  }
}

/**
 * Helper to identify user "Warmth"
 */
export function getUserWarmth(): 'WARM' | 'COLD' {
  if (typeof window === 'undefined') return 'COLD';
  const accepted = localStorage.getItem('rp_disclaimer_accepted');
  const visits = parseInt(localStorage.getItem('rp_visit_count') || '0');
  
  if (accepted === 'true' || visits > 1) return 'WARM';
  return 'COLD';
}

/**
 * Increment visit count
 */
export function recordVisit() {
  if (typeof window === 'undefined') return;
  const current = parseInt(localStorage.getItem('rp_visit_count') || '0');
  localStorage.setItem('rp_visit_count', (current + 1).toString());
}
