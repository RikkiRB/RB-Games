// Keep sign-in, checkout and arbitrary query data out of analytics URLs.
export function cleanAnalyticsValue(value, key = '') {
  // Dates have no enumerable entries. Rebuilding one as an object loses the
  // SDK's timestamp and produces {} in the outbound JSON.
  if (value instanceof Date) return value;
  if (Array.isArray(value)) return value.map(item => cleanAnalyticsValue(item, key));
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([name, item]) => [name, cleanAnalyticsValue(item, name)])
  );
  if (typeof value !== 'string') return value;
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      url.username = ''; url.password = ''; url.hash = ''; url.search = '';
      return /referr/i.test(key) ? url.origin : url.href;
    } catch { return '[redacted]'; }
  }
  if (/token|password|secret|email|authorization|code$/i.test(key)) return '[redacted]';
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)) return '[redacted]';
  return value;
}

export function cleanAnalyticsEvent(event) {
  // Sanitize visitor properties, preserving the SDK's delivery envelope.
  const clean = { ...event };
  for (const key of ['properties', '$set', '$set_once']) {
    if (event[key] !== undefined) clean[key] = cleanAnalyticsValue(event[key]);
  }
  return clean;
}

export function privacySignal(navigator) {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes';
}

// Load the Google tag only after the visitor has opted in. The game launch
// path uses its own analytics and may contain sign-in or checkout parameters.
export function createGa4Controller({ allowed, measurementId, window, document, location }) {
  let started = false;
  const command = (...args) => {
    window.dataLayer ||= [];
    window.dataLayer.push(args);
  };
  return {
    start() {
      if (started || !allowed() || /^\/play(?:\/|$)/.test(location.pathname)) return false;
      started = true;
      const pageLocation = location.origin + location.pathname;
      let pageReferrer;
      try { pageReferrer = document.referrer ? new URL(document.referrer).origin : undefined; }
      catch { /* An invalid referrer is omitted. */ }
      command('js', new Date());
      command('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied',
      });
      command('config', measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: pageLocation,
      });
      command('event', 'page_view', {
        page_location: pageLocation,
        page_title: document.title,
        ...(pageReferrer ? { page_referrer: pageReferrer } : {}),
      });
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      script.dataset.rbGa4 = '';
      document.head.append(script);
      return true;
    },
    stop() {
      if (!started) return false;
      command('consent', 'update', {
        analytics_storage: 'denied', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied',
      });
      return true;
    },
  };
}

export function createAnalyticsController({ load, allowed, projectKey }) {
  let sdk, loading, capturing = false;
  return {
    async start() {
      if (!allowed()) return;
      if (!loading) loading = load().catch(error => { loading = undefined; throw error; });
      const module = await loading;
      // Consent can be withdrawn while the module is downloading.
      if (!allowed()) return;
      if (!sdk) {
        sdk = module.analytics;
        sdk.init({
          projectKey,
          requestBatching: false,
          install: { framework: 'web', agent: 'other' },
          autocapture: false,
          maskAllText: true,
          maskAllElementAttributes: true,
          persistence: 'localStorage',
          optOutCapturingByDefault: true,
          respectDnt: true,
          beforeSend: event => allowed() ? cleanAnalyticsEvent(event) : null,
        });
      }
      // Apply the site's saved consent after init on every page. The SDK can
      // otherwise retain an earlier opt-out after our visitor chooses Allow.
      if (!capturing) { sdk.optInCapturing(); capturing = true; }
    },
    stop() { sdk?.optOutCapturing(); capturing = false; },
    async trackEvent(name, properties = {}) {
      // Do not queue outcomes from before consent or replay them later.
      if (!allowed()) return;
      await this.start();
      if (allowed() && capturing) sdk.trackEvent(name, cleanAnalyticsValue(properties));
    },
  };
}
