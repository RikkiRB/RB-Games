import { publishedFeed } from './feed-config.js';

const main = document.querySelector('#main');
const site = 'https://rbgames.dev';
const api = 'https://api.heycatch.ai/v1/articles';
const allowed = new Set('p h2 h3 h4 ul ol li table thead tbody tr th td strong b em i blockquote code pre a br hr figure figcaption'.split(' '));
const ignored = new Set(['iframe','script','style','template','form','object','embed','svg','math']);

function element(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

async function get(slug, offset = 0, retry = true) {
  const url = new URL(slug ? api + '/' + encodeURIComponent(slug) : api);
  url.searchParams.set('key', publishedFeed);
  if (!slug) {
    url.searchParams.set('limit', '50');
    url.searchParams.set('offset', String(offset));
  }
  const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(10000) });
  if (response.status === 429 && retry) {
    const seconds = Number(response.headers.get('Retry-After') || 1);
    if (Number.isFinite(seconds) && seconds >= 0 && seconds <= 30) {
      await new Promise(resolve => setTimeout(resolve, seconds * 1000));
      return get(slug, offset, false);
    }
  }
  if (!response.ok) throw Object.assign(new Error('Feed unavailable'), {status: response.status});
  return response.json();
}

// Keep media first-party or on the publisher’s HTTPS hosts. Never copy raw attributes.
function mediaURL(raw) {
  if (!raw) return '';
  try {
    const url = new URL(raw, site);
    if (url.protocol === 'https:' && !url.username && !url.password &&
        (url.origin === site || url.hostname === 'heycatch.ai' || url.hostname.endsWith('.heycatch.ai'))) return url.href;
  } catch { /* Skip malformed media. */ }
  return '';
}

function clean(node) {
  if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent);
  const tag = node.localName;
  if (tag === 'img' || tag === 'video') {
    const src = mediaURL(node.getAttribute('src')) || (tag === 'video' &&
      [...node.querySelectorAll('source')].map(el => mediaURL(el.getAttribute('src'))).find(Boolean));
    const alt = node.getAttribute('alt') || '';
    if (!src) return document.createTextNode(alt);
    const media = document.createElement(tag);
    media.referrerPolicy = 'no-referrer';
    if (tag === 'img') {
      media.loading = 'lazy';
      media.alt = alt;
    } else {
      media.controls = true;
      media.preload = 'none';
      media.playsInline = true;
      const poster = mediaURL(node.getAttribute('poster'));
      if (poster) media.poster = poster;
      for (const track of node.querySelectorAll('track')) {
        const path = mediaURL(track.getAttribute('src'));
        if (path && ['subtitles','captions'].includes(track.kind)) {
          const caption = document.createElement('track');
          Object.assign(caption, {src:path, kind:track.kind, label:track.label, srclang:track.srclang});
          media.append(caption);
        }
      }
    }
    media.src = src;
    return media;
  }
  if (ignored.has(tag)) return document.createDocumentFragment();
  const target = allowed.has(tag) ? document.createElement(tag) : document.createDocumentFragment();
  if (tag === 'a' && node.hasAttribute('href')) {
    try {
      const url = new URL(node.getAttribute('href'), location.href);
      if (['https:', 'http:'].includes(url.protocol)) target.href = url.href;
    } catch { /* Keep the visible link text. */ }
  }
  if (tag === 'h2' && node.id) target.id = node.id;
  for (const child of node.childNodes) target.append(clean(child));
  return target;
}

function metadata(name, value) {
  const field = name.startsWith('og:') ? 'property' : 'name';
  let meta = document.head.querySelector('meta[' + field + '="' + name + '"]');
  if (!meta) { meta = document.createElement('meta'); meta.setAttribute(field, name); document.head.append(meta); }
  meta.content = value || '';
}

function dateLine(item) {
  return element('p', [item.published, item.read_time && item.read_time + ' min read'].filter(Boolean).join(' · '));
}

async function render() {
  const slug = decodeURIComponent(location.pathname.replace(/^\/blog\/?/, '').replace(/\/$/, ''));
  try {
    if (!slug) {
      const cards = document.createDocumentFragment();
      let count = 0;
      do {
        const result = await get(null, count);
        for (const item of result.articles) {
          const card = element('article', '');
          card.className = 'guide-card';
          const link = element('a', item.title);
          link.href = '/blog/' + encodeURIComponent(item.slug);
          const heading = element('h2', '');
          heading.append(link);
          card.append(heading, dateLine(item));
          cards.append(card);
        }
        count += result.articles.length;
        if (!result.articles.length || count >= result.total) break;
      } while (true);
      document.getElementById('more-stories').replaceChildren(cards);
      return;
    }
    main.replaceChildren(element('p','Loading article…'));
    const {article} = await get(slug);
    document.title = article.title + ' | RB Games';
    const canonical = site + '/blog/' + encodeURIComponent(article.slug);
    document.querySelector('link[rel=canonical]').href = canonical;
    for (const [name,value] of Object.entries({'description':article.meta_description,'og:title':article.title,'og:description':article.meta_description,'og:type':'article','og:url':canonical,'twitter:description':article.meta_description})) metadata(name,value);
    if (article.jsonLd && Object.keys(article.jsonLd).length) {
      const data = document.createElement('script');
      data.type = 'application/ld+json';
      data.textContent = JSON.stringify({url:canonical,mainEntityOfPage:canonical,...article.jsonLd}).replace(/</g,'\\u003c');
      document.head.append(data);
    }
    const root = document.createElement('article');
    root.lang = article.language || 'en';
    if (['ar','he','fa','ur'].includes(root.lang)) root.dir = 'rtl';
    const template = document.createElement('template');
    template.innerHTML = article.content_html || '';
    for (const child of template.content.childNodes) root.append(clean(child));
    const headings = [...root.querySelectorAll('h2[id]')].filter(h => h.id !== 'faq');
    if (headings.length) {
      const toc = document.createElement('nav'), list = document.createElement('ul');
      toc.setAttribute('aria-label','Table of contents');
      for (const h of headings) {
        const li = document.createElement('li'), link = element('a',h.textContent);
        link.href = '#' + encodeURIComponent(h.id); li.append(link); list.append(li);
      }
      toc.append(element('h2','Table of contents'),list);
      const intro = root.querySelector('h2:not([id])');
      if (intro && /^key takeaways$/i.test(intro.textContent.trim()) && intro.nextElementSibling?.matches('ul,ol')) intro.nextElementSibling.after(toc);
      else root.prepend(toc);
    }
    main.replaceChildren(element('h1',article.title),dateLine(article),root);
  } catch (error) {
    if (!slug) return;
    main.replaceChildren(element('h1',error.status === 404 ? 'Article not found' : 'RB Games blog'),element('p',error.status === 404 ? 'This article is unavailable.' : 'Articles could not be loaded. Please try again.'));
  }
}
render();
