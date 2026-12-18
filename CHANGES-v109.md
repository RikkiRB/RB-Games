# RB Games website v109 (prepared 18 December 2026 from live v108)

Game names made consistent. No layout, gameplay or URL changes.

- PERIGEE PANIC 3D -> PERIGEE PANIC: Entrega (studio page heading, video label and meta description; Skycoat footer; about, author, beginner's guide and updates FAQ; flight portal text).
- "a separate prototype in development" -> "a separate game in development" for Entrega.
- /vr/ heading and tab title -> PERIGEE PANIC VR (web); products.json and portal names "Perigee Panic VR" -> PERIGEE PANIC VR (web).
- Mixed-case "Perigee Panic" -> PERIGEE PANIC in visible text, labels and meta descriptions on the homepage and in the flight portal. URLs unchanged.
- "Perigee Panic · One Burn" -> PERIGEE PANIC: One Burn.
- Browser tab title now leads with the studio: "RB Games — <stop name>" instead of "Perigee Panic — RB Games".
- Flight bundle renamed flight-7d2ffc079dc3.js -> flight-a86eba188893.js (index.html updated); old bundle kept for open tabs.

Checks: node --check passed on the new bundle; products.json parses; node --test tests/*.test.mjs 16/16 passed.
Not yet done: product entries for PERIGEE PANIC: Entrega and Glass Half Full (need icons and stills).

## v110 (18 December 2026)
- Private, no-index portfolio page for Nintendo developer review at /review/nintendo-3c87b33bbc/ (not linked, not in the sitemap; X-Robots-Tag noindex).
- rbgames-studio.pages.dev test addresses send X-Robots-Tag: noindex so only rbgames.dev is indexed.

## v111 — Phase 1: HTML-first homepage
- New homepage: every product readable without JavaScript, with prices, buttons, FAQ and structured data.
- The 3D flight moved to /arcade/; old /#hash links forward there.
- New pages: /store/, /shopcheck/ (with privacy notice), 404.html.
- Sitemap: added /store/, /shopcheck/, /arcade/.

## v112 — Scroll flight homepage
- Homepage opens with a scroll-driven flight through space (three.js r181, self-hosted, MIT): live dioramas for PERIGEE PANIC (real Earth, asteroid belt, ship firing), Mechanic Panic (PIP dancing on his hospital platform), StoryDev (trailer screen with orbiting story graph), Bellwick (knocking parcel in the snow), ShopCheck, Release Desk (apps launching into store portals) and Coming next (Entrega video, flying Glass Half Full glass, Skycoat).
- Stop scrolling at a diorama to see its card with prices and buttons; dots jump between stops.
- 15 real player quotes from gd.games and itch.io fly past between stops, and appear as a readable "What players say" section.
- Falls back to the plain hero with reduced motion or no WebGL.

## v113 — Phases 2 and 3: catalogue, courses, Learn, feeds
- StoryDev buy buttons now go to Digistore24 (product 776758, verified checkout); itch.io kept as an alternative. Platform line corrected to Windows, Mac and Ubuntu ARM64.
- Three StoryDev packs written in StoryDev's own script format and saved as .storydev.json projects: The Last Lamp at Pell Quay (free), Your First Week at Harbour & Co. (€29), The Late Delivery (€19), each with a pack page and an in-browser preview player.
- /store/ rebuilt with packs and bundles; new /courses/ with the course outline; new /learn/ with five guides.
- Release Desk page rewritten from the product site, with honest beta and store-support wording; homepage claims corrected.
- products.json updated; new What's new RSS feed at /updates.xml; sitemap now 42 URLs.
