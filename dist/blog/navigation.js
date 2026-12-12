import { publishedFeed } from './feed-config.js';
const url = new URL('https://api.heycatch.ai/v1/articles');
url.search = new URLSearchParams({key:publishedFeed,limit:'1'});
try {
  const response = await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(5000)});
  if (response.ok && (await response.json()).total > 0) document.getElementById('studio-blog-link').hidden = false;
} catch { /* The rest of the home page works independently of the blog. */ }
