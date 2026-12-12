/* Browser-only store adapter. Native Android/iOS builds never include this file. */
(() => {
  'use strict';
  const origin = 'https://rbgames.dev', product = 'full_content_upgrade';
  const request = [...crypto.getRandomValues(new Uint8Array(16))].map(v => v.toString(16).padStart(2, '0')).join('');
  let state = { owned: false, ready: true, price: '€2.99' }, lastScene, popup, dialog, note;
  const globals = scene => scene.getGame().getVariablesForExtension?.('RBPC_PaidContent') || scene.getGame().getVariables();
  const displayPrice = () => state.price.replace(/€/g, 'EUR ');
  const apply = scene => {
    lastScene = scene;
    for (const v of new Set([globals(scene), scene.getGame().getVariables()])) {
      v.get('RBPC_Ownership').setString(state.owned ? 'Owned' : 'NotOwned');
      v.get('RBPC_PriceDisplay').setString(state.price);
      v.get('RBPC_Operation').setString('Idle');
      v.get('RBPC_LastError').setString('');
    }
  };
  const close = () => {
    dialog.close();
    lastScene?.getGame().getVariables().get('RBG_AccountDialogOpen').setBoolean(false);
  };
  function account() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.setAttribute('aria-label', 'RB Games Extras Pack');
      dialog.style.cssText = 'box-sizing:border-box;width:min(540px,calc(100% - 32px));max-height:calc(100% - 32px);overflow:auto;border:2px solid #ff8c28;border-radius:12px;padding:24px;background:#0d1226;color:white;font:17px/1.5 Arial,sans-serif;';
      const heading = document.createElement('h2'); heading.textContent = 'RB GAMES EXTRAS PACK';
      const info = document.createElement('p');
      info.textContent = 'Use your RB Games account to buy through Stripe or restore an existing Extras Pack. Free play needs no account. Your sign-in stays on rbgames.dev.';
      note = document.createElement('p'); note.setAttribute('role', 'status');
      const open = document.createElement('button'); open.textContent = 'Open RB Games account ↗';
      open.style.cssText = 'width:100%;min-height:52px;padding:12px;font:bold 18px Arial;background:#ff9136;border:0;border-radius:8px;cursor:pointer;';
      open.addEventListener('click', () => {
        const url = new URL('/play/', origin);
        url.searchParams.set('itch_origin', location.origin); url.searchParams.set('itch_request', request);
        popup = window.open(url.href, 'rb-perigee-account-' + request);
        note.textContent = popup ? 'Finish on RB Games, then return here. If checkout opens a separate tab, use this button again to restore the completed purchase.' : 'Allow the RB Games account tab to open, then try again.';
      });
      const done = document.createElement('button'); done.textContent = 'Back to game';
      done.style.cssText = 'width:100%;min-height:48px;margin-top:12px;padding:10px;font:18px Arial;background:#182d43;color:white;border:1px solid #77cad6;border-radius:8px;cursor:pointer;';
      done.addEventListener('click', close);
      dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
      dialog.append(heading, info, note, open, done); document.body.append(dialog);
    }
    note.textContent = state.owned ? 'Extras Pack restored. Premium styles are unlocked.' : 'After a reload, use Restore Purchases to reconnect your account. itch.io donations do not unlock the Extras Pack.';
    lastScene?.getGame().getVariables().get('RBG_AccountDialogOpen').setBoolean(true);
    if (!dialog.open) dialog.showModal();
  }
  window.RBPerigeeWeb = Object.freeze({ openAccount: account });
  window.addEventListener('message', event => {
    const data = event.data;
    if (event.origin !== origin || !popup || event.source !== popup || data?.type !== 'RB_ITCH_STATE' || data.request !== request || data.product !== product) return;
    if (typeof data.price === 'string' && data.price.length < 40 && data.price) state.price = data.price;
    state.ready = data.ready === true;
    state.owned = data.verified === true && data.owned === true;
    if (lastScene) apply(lastScene);
    if (note) note.textContent = state.owned ? 'Extras Pack restored. Premium styles are unlocked. You can return to the game.' : data.verified ? 'No completed Extras Pack purchase is linked to this RB Games account yet.' : 'Sign in on the RB Games account page to continue.';
  });
  const override = (prefix, name, fn) => { const entry = gdjs['evtsExt__' + prefix + '__' + name]; if (entry) entry.func = fn; };
  for (const name of ['RegisterItem', 'FinalizeRegistration', 'FinalizePurchase', 'WatchItemEvent']) override('InAppPurchase', name, () => {});
  override('InAppPurchase', 'StoreReady', () => state.ready);
  override('InAppPurchase', 'ProductOwned', (_scene, id) => id === product && state.owned);
  override('InAppPurchase', 'GetProduct', (scene, id, variable) => { if (id === product) scene.getVariables().get(variable).fromJSObject({ id, owned: state.owned, pricing: { price: state.price }, offers: [{ pricingPhases: [{ price: state.price }] }] }); });
  for (const name of ['OrderItem', 'RestorePurchases']) override('InAppPurchase', name, account);
  for (const name of ['RBPC_PurchaseUpgrade', 'RBPC_RestorePurchases', 'RBPC_RefreshOwnership', 'RBPC_OfflineCacheRestore', 'RBPC_BeginStoreInit']) override('RBPC_PaidContent', name, scene => {
    apply(scene);
    if (!['RBPC_OfflineCacheRestore', 'RBPC_BeginStoreInit'].includes(name)) account();
  });
  // Current game scenes call the native-wrapper API; route those calls too.
  const nativeOverride = (name, fn) => { const entry = gdjs['evtsExt__RBPC_PaidContent__' + name]; if (entry) entry.func = fn; };
  nativeOverride('RBPC_NativeReady', () => state.ready);
  nativeOverride('RBPC_NativeOwned', (_scene, id) => id === product && state.owned);
  nativeOverride('RBPC_NativeProduct', (scene, id, variableName) => {
    if (id === product) scene.getVariables().get(variableName).fromJSObject({ id, owned: state.owned, price: state.price, pricing: { price: state.price } });
  });
  nativeOverride('RBPC_NativeConnect', scene => apply(scene));
  nativeOverride('RBPC_GetPriceDisplay', displayPrice);
  nativeOverride('RBPC_NativeOrder', account);
  nativeOverride('RBPC_NativeRestore', account);
  gdjs.registerRuntimeScenePostEventsCallback(scene => {
    if (!['Addons', 'ExtrasPack'].includes(scene.getName())) return;
    for (const object of scene.getAdhocListOfAllInstances()) {
      if (object instanceof gdjs.TextRuntimeObject) { const text = object.getRendererObject(); text.style.trim = true; text.updateText(false); object.setY(object.getY()); }
    }
    const message = state.owned ? 'Extras Pack owned. Premium styles unlocked.' : 'Buy or restore with your RB Games account.';
    for (const object of scene.getObjects('RBPC_UI_StoreStatus')) object.getBehavior('Text').setText(message);
  });
  gdjs.registerRuntimeScenePreEventsCallback(apply);
  gdjs.registerRuntimeScenePostEventsCallback(apply);
})();
