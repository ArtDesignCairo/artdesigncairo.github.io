# Handoff — ART Design Website (read this in a new chat)

Project folder: `E:\ART-Design Brand\Website` (NOT a git-hosted repo yet; local git repo being prepared).

## What the site is
Static site for "ART Design" — the user's uncle's Cairo architectural scale-model workshop, established in 1984. No build step. Owner contact: WhatsApp +201223126605, email markmagdy00.mm@gmail.com (placeholder until real one).

Files: `index.html` (EN), `ar/index.html` (AR, RTL, NEW), `master.css`, `work.css`, `work.js`, `work-data.js`, `motion.js`, `img/` (~230 MB, 1669 jpgs — thumbs in `img/work/<slug>/t/`, full-size next to it).

## Design direction (locked, user approved)
"Cracktro Night": `--void:#050505`, `--ash:#8f887a`, `--bone:#d8d2c0`, `--ivory:#f2ecdc`, `--amber:#e8a13c`. Fonts: Michroma (display) + Share Tech Mono (body), Cairo added for Arabic. Dust-canvas particle background (`#dust` in motion.js), `.mask-line` hero reveals, `.reveal` scroll fades. No boxes/borders aesthetic. The `.kicker` eyebrow-chip style is intentional and consistent across all sections — an impeccable hook flags it as "AI SaaS cliché"; it was left as-is deliberately.

## Feature state — ALL DONE AND VERIFIED
- Full redesign done; hero 3D/animation section deleted entirely (user hated it; three.min.js script tag removed).
- WhatsApp ghost-green button (`a.btn.wa`) next to every "Request a quote" (hero, services, lighting, category CTA, project CTA) → `https://wa.me/201223126605?text=...`.
- Portfolio browser: hash routes `#work/<type|scale|era>/<category>[/<project>]`. Category view shows ALL photos in one wall grouped by project, with sticky left `.index` project rail (contacts-list scroll-spy: lights amber on nearest project, click scrolls). Scroll-spy handler on `view._spy` (removed on view close to avoid leaks).
- Lightbox `#lb` fixed (running photo index `off`/`phOff` so it opens the clicked photo).
- Arabic version DONE: `ar/index.html` (`<html lang="ar" dir="rtl">`, Cairo font), work-data.js has `"ar":{types,scales,eras}` block (ids match EN: era ids `after`/`before`), work.js has `AR()` helper + `L` string table + `pick = D[AR()?'ar':'en']`, `src()` prefixes `../` when AR. RTL overrides in master.css under `html[dir="rtl"]` (mirrored `.index` rail, hero-meta, select arrow, `.t-go`, lb-p/lb-n). EN page has "العربية" nav link → `ar/index.html`; AR page has "EN" → `../index.html`.
- Project titles stay English in AR view (intentional).

## Publishing — the current task, half done
User said "publish it please" (chose GitHub Pages, "option 2", earlier). Machine state: `gh` CLI NOT installed. Git 2.52 installed, can reach github.com but NO credentials. Repo now `git init`-ted on branch `main`, `.gitignore` written (node_modules, Thumbs.db, .claude/, .impeccable/, .claude-launch.json). A `git add -A && git commit` of the ~230 MB of images was running in background and may still be running (task id bz7y1t6q4) — CHECK `git log --oneline` in the Website folder first; if empty, rerun the commit (note: `git config --global --add safe.directory 'E:/ART-Design Brand/Website'` was already set).

⚠️ GitHub Pages / git push limits: GitHub blocks files >100 MB and repos >~1–2 GB practical, soft warning at 1 GB. Largest single image is ~528 KB so no single-file problem, but the repo is ~230 MB / 1669 files — push will be slow but should work. Full-size images (167 MB) are never shown larger than their thumbnails (43 MB) on the site; if push fails, dropping full-size non-`t/` images from git is the fallback (site only needs `t/` thumbs + top-level img/*.jpg hero/section images — VERIFY that claim in work.js `src()` before doing it).

Remaining steps to give the user (cannot be done for them — no auth):
1. `git push` needs their GitHub login. Easiest: install GitHub CLI (`winget install GitHub.cli`), then `gh auth login`, then:
   - `gh repo create art-design-site --public --source=. --push`
2. GitHub.com → repo → Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / root → Save.
3. Site live at `https://<username>.github.io/art-design-site/`; Arabic at `/ar/`. (Custom domain optional, later.)
4. Caveat: mailto form + `og:image` relative path work fine on Pages; nothing else server-dependent.

## Local preview
`.claude/launch.json` config `artdesign-site` → npx http-server port 8931. ALWAYS preview via that server (file:// can't run local JS). EN: `http://localhost:8931/`, AR: `http://localhost:8931/ar/`. AR page was load-verified (200s on css/js, no console errors) but NOT visually screenshot-verified — worth one look, especially RTL rail and the Arabic WhatsApp link.

## User preferences
Ponytail mode full (lazy minimal changes). User is non-technical-ish (Egypt, communicates in English), wants things done for them. Their last request: "publish it please".
