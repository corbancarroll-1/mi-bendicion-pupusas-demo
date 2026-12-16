# Pupusas y Tacos Mi Bendición: demo website

Concept site for **Pupusas y Tacos Mi Bendición**, 2889 FM 1460, Georgetown, TX 78626, (512) 694-6375.
Live: https://corbancarroll-1.github.io/mi-bendicion-pupusas-demo/

## The pitch
New spot, 4.9★ but only 12 reviews, no menu, prices or hours anywhere. This site gives them:
- Spanish-first, with an English toggle.
- "¿Primera vez con pupusas?" explainer for new customers.
- Pupusa order builder: pick masa and quantities, get a running total and a ready-to-read phone order.
- Salvadoran + Mexican menu, live hours, directions.

## What's real vs. guessed
| Item | Source |
|---|---|
| Name, address, phone, 4.9★ / 12 Google reviews, no website | Google Maps (Dec 2026) |
| Menu items and prices | **Placeholder**: typical pupusería menu, confirm |
| Hours (closed Mon) | **Guess**: confirm |
| Photos | **Illustrated slots** |

Look: Bagel Fat One + Albert Sans, Salvadoran blue / masa yellow / curtido green.

## Stack & standards
- Plain HTML/CSS/JS, no build step. Preview with `python3 -m http.server` and open http://localhost:8000.
- Fonts self-hosted from Fontsource (SIL OFL, see `assets/fonts/OFL-LICENSE.txt`).
- Security: strict CSP (no inline JS/CSS, no third-party hosts), HSTS, nosniff, frame-deny, referrer and permissions policy in `_headers` and `vercel.json`. JSON data files are validated before use and rendered with `textContent` only.
- Accessibility: semantic landmarks, skip link, visible focus, keyboard tabs and menu (Escape closes), labelled form fields with inline errors, count-ups announce the final number only, all motion off under `prefers-reduced-motion`. Axe (WCAG 2 A/AA): no violations.
- Live open/closed status in Central Time from `data/hours.json`: the owner edits one file.

## Before going live
- Replace illustrated photo slots with the business's own photos (Google Maps / Facebook / Instagram).
- Confirm everything marked Guess / Confirm / Demo on the page.
- Wire any form to a real endpoint and add its host to `connect-src` / `form-action`.
