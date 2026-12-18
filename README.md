## VR V78: extended waves and multiple portals

`dist/vr/` contains the validated V78 production distribution from PERIGEE PANIC 3D.
The upstream game passed TypeScript, 329 automated checks, a scripted six-wave
encounter completion check and a production build before copying.

This release adds longer finite enemy rosters, three portal approaches, tougher
flagships with separately tracked escorts, and the existing Fal Commander voice
for pirate announcements. It preserves V77 seated placement, rapid fire, inertia,
credits and Paul Simmons danger music. The distribution is copied byte-for-byte.
Old hashed assets remain for already-open tabs. Files outside /vr are unchanged.
Physical Quest hand response, comfort and browser rendering still require device
verification; the scripted checks are not a headset playthrough.

# RB Games production website

Frontend distribution of https://github.com/RikkiRB/RB-Games. The Supabase function and migrations remain in that repository. Rebuild the frontend after each GDevelop export and copy the resulting frontend into dist before publishing this Site. Server credentials are stored only in Supabase.

HeyCatch analytics comes from merged PR #1 (GitHub merge commit ded482655c44540be29f1bfc0a7853d62d2c9bdd), with the latest main-branch fix a2a3e3de2541bb8676f59e3b061abc39dd3a14fa for analytics timestamps, delivery envelopes, and saved consent. The latest game/account privacy wording from the production Site is retained.

After editing deployed shell files, run `node scripts/build-web.mjs` to update the offline cache. Run `node --test tests/*.test.mjs` for consent, URL-redaction and gameplay-start checks. The SDK loads only after consent; the homepage footer, game footer and installed App options expose Analytics settings. No tracker is installed inside the game iframe. The game adapter notifies the parent when a new `Game` scene loads; the parent reports `game_start` only with analytics consent. Menus, iframe loads and pause/resume do not count. Events missed before consent or while offline are not replayed. Dashboard receipt still requires a real consented play test; do not simulate production events to complete setup.

The consent script and offline shell are deployed here; the pinned remote SDK and ingestion traffic are never placed in the offline cache. Production verification still requires browser consent checks, launching the game, and observing receipt in HeyCatch.
