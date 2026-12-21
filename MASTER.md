# ART Design — MASTER.md
Design system. Single source of truth. Validated theses (2026-12-18) govern.

## Palette
| Token | Value | Job |
|---|---|---|
| --paper | #F7F1E5 | page ground, warm ivory |
| --stone | #EDE4D3 | alternating section ground |
| --ink | #1A1A1A | text, fills, borders |
| --ink-soft | #4A463E | secondary text |
| --bronze | #6E541F | accent: actions, highlights, numerals |
| --line | rgba(26,26,26,.18) | hairlines |
On ink sections text is paper. Bronze only marks action/emphasis, never decoration.

## Type
- Display: "Fraunces" (Google Fonts), opsz on, weights 500/600. Hero 96-124px, section heads 44-72px, tight leading (.95-1.05), no uppercase.
- Body/UI: Helvetica Neue stack. Body 17-18px. Kickers: 13px caps sans, letterspaced .14em.
- Numerals in stats/labels: Fraunces.

## Spacing
Airy but anchored: section padding clamp(96px,12vw,180px); content wrap min(1240px, 100%-64px); rhythm 8px base.

## Component style
Sharp corners (radius 0). Filled ink buttons with bronze fill-sweep hover (600ms cubic-bezier(.2,.7,.2,1)).
Hairline rules separate sections/heads. No shadows, no glass, no glow. Images flat, no radius.

## Motion tokens (from interaction thesis)
- Fast: 250ms (color, small UI) · Medium: 600ms (hovers, reveals) · Slow: 900ms (hero entrance)
- Easing: cubic-bezier(.2,.7,.2,1) everywhere. No bounce/spring.
- Scroll reveals: masked line reveals on headlines (clip-path), translateY 34px + fade on blocks, stagger 90ms.
- Image motion: parallax on photos only (never text), hover zoom 1.04/700ms.
- Forbidden: marquee/auto-scroll, scroll cue, bounce, glow, spin, parallax on text.
- Reduced motion: all reveals appear static; 3D villa renders finished.

## Sections (order)
1. Hero (full-bleed photo, serif headline, vertical meta rail)
2. Stats band (ink, Fraunces numerals)
3. Villa build (scroll 3D, masked headline sync)
4. Work index (editorial rows: number, title, scale, year, thumbnail hover-zoom)
5. Services (asymmetric: wide lead col + stacked entries, not 3 equal cards)
6. Lighting (ink full-bleed, night photos)
7. Quote form (paper, serif heading, bronze submit)

## Allowed patterns
Numbered section labels; hairline rules; full-bleed photo moments; slow image zooms; scroll-reveal choreography; static accent strip (removed the auto-scroll).
