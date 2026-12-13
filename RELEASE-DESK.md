# RB Games · Flight portal

Use branch `rbgames-live` of `https://github.com/RikkiRB/RB-Games.git`. The complete website is in **dist/**. The repository root retains the original GitHub Pages project and backend files. Keep them out of the website upload.

## Sync with Release Desk
Use an independent, clean checkout of this branch. In builds that have **Source Git sync**, set **Destination branch** to `rbgames-live`, choose the repository root and refresh commits. Pull if your local branch is behind. Release Desk checks that updates can fast-forward. If commits have diverged, review the differences before reconciling. The website connector for product cards and devlogs has a separate purpose.

## Site
Serve `dist/` as a static website. For local checks use `python3 -m http.server 3000 --bind 127.0.0.1 --directory dist`. Check the homepage, analytics choices, flight map, #storydev, #clive, /play/ and /vr/. The homepage links to the interactive scenes through hash routes. Hosted accounts, purchases and WebXR may require their normal production environment.

Edit portal JavaScript under `portal-source/src/` and CSS in `portal-source/style.css`, `portal-source/evolution.css` and `portal-source/arcade.css`. With Node.js 22 or newer, run `npm ci`, `node --test` and `npm run build` inside `portal-source/`. The build fingerprints both files and updates the homepage references. Game exports and the six StoryDev art studies are in `dist/`. Check `#storydev/looks`, `#storydev/backgrounds`, `#perigee/evolution` and `#arcade` after rebuilding. Old `#vr` and `#burn` bookmarks should open the corresponding Perigee scenes. Keep the existing analytics, verification, privacy, redirect and player files in place. The older root-level build scripts target the previous website.

ChatGPT Sites serves rbgames.dev from a separate source repository. Syncing this GitHub branch does not deploy the site.

## VR development

The Meta competition has ended and the VR release freeze is lifted. The current /vr/ build remains live while development continues on its successor.
