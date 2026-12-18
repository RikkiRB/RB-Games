// Use the original image URL when a thumbnail links to a larger image.
(() => {
  const imageURL = /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#].*)?$/i;
  const dialog = document.createElement('dialog');
  dialog.className = 'site-image-preview';
  dialog.setAttribute('aria-label', 'Image preview');
  dialog.innerHTML = '<div class="preview-toolbar"><span></span><button type="button" autofocus>Close</button></div><img alt=""><a hidden>Visit original link</a>';
  document.body.append(dialog);
  const close = dialog.querySelector('button');
  const enlarged = dialog.querySelector('img');
  const caption = dialog.querySelector('span');
  const destination = dialog.querySelector('a');
  let opener;
  function show(trigger, image, anchor) {
    opener = trigger;
    const original = anchor && imageURL.test(anchor.href);
    enlarged.src = original ? anchor.href : image.currentSrc || image.src;
    enlarged.alt = image?.alt || trigger.textContent.trim() || 'Enlarged image';
    caption.textContent = enlarged.alt;
    destination.hidden = !anchor || original;
    if (!destination.hidden) {
      destination.href = anchor.href;
      destination.textContent = anchor.hostname.includes('youtube') ? 'Watch video' : 'View source';
    }
    dialog.showModal();
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    enlarged.removeAttribute('src');
    opener?.focus({preventScroll:true});
  });
  function attach(trigger, image, anchor) {
    trigger.classList.add('site-zoom-trigger');
    trigger.setAttribute('aria-haspopup','dialog');
    if (!anchor) {
      trigger.setAttribute('role','button');
      trigger.tabIndex = 0;
      trigger.setAttribute('aria-label','Enlarge ' + image.alt);
      trigger.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          trigger.click();
        }
      });
    } else if (image && imageURL.test(anchor.href)) {
      anchor.removeAttribute('target');
    }
    trigger.addEventListener('click', event => {
      event.preventDefault();
      show(trigger, image, anchor);
    });
  }
  for (const image of document.images) {
    if (!image.alt || image.closest('dialog,button,header,footer,nav,[role="button"]') || image.id === 'machine') continue;
    const anchor = image.closest('a');
    if (anchor && (anchor.hasAttribute('download') || (!imageURL.test(anchor.href) && !image.closest('figure')))) continue;
    attach(anchor || image, image, anchor);
  }
  for (const anchor of document.querySelectorAll('a[href]:not([download])')) {
    if (imageURL.test(anchor.href) && !anchor.querySelector('img')) attach(anchor,null,anchor);
  }
})();
