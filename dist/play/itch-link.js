// Only purchase state crosses this channel. Account tokens stay on rbgames.dev.
export function createItchLink(win = window) {
  const allowed = new Set(['https://html-classic.itch.zone']);
  const params = new URLSearchParams(win.location.search);
  let link;
  try {
    if (params.has('itch_request')) {
      const origin = params.get('itch_origin'), request = params.get('itch_request');
      if (allowed.has(origin) && /^[a-f0-9]{32}$/.test(request || '') && win.opener) {
        link = { origin, request };
        win.sessionStorage.setItem('rb.itch.link', JSON.stringify(link));
      }
    } else if (params.has('checkout')) {
      const cached = JSON.parse(win.sessionStorage.getItem('rb.itch.link'));
      if (allowed.has(cached?.origin) && /^[a-f0-9]{32}$/.test(cached?.request || '') && win.opener) link = cached;
    } else win.sessionStorage.removeItem('rb.itch.link');
  } catch { /* A blocked store must not prevent normal website play. */ }
  if (!link) return null;
  return {
    send(state) {
      win.opener?.postMessage({ type: 'RB_ITCH_STATE', request: link.request,
        product: 'full_content_upgrade', owned: state.owned === true && state.verification === 'server',
        verified: state.verification === 'server', ready: state.ready === true,
        price: typeof state.price === 'string' ? state.price : '' }, link.origin);
    }
  };
}
