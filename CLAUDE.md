# CLAUDE.md — Varvara Sharova Coaching Website

This file tells Claude everything it needs to know to work on this project without asking basic questions every time.

---

## Who this is for

**Varvara Sharova** — TUM student, SAP STAR student, ICF Level 2 coach in training (certification starts May 2025). Based in Munich. Coaching international clients in English and Russian. Currently in pro bono phase — not yet registered as Selbstständige.

---

## What this project is

A single-page coaching website. Currently live at localhost during development. Built with HTML/CSS/JS (Tailwind). Two versions exist in the same file — pro bono (current) and paid (future, swap 6 elements when ready).

Key files in this project:
- `index.html` — the website
- `DESIGN.md` — full design system (colors, fonts, components, spacing)

Additional docs on Miro: https://miro.com/app/board/uXjVGjhx1M4=/ — brand overview, all section copy, Stitch prompt, German legal compliance, pro bono version guide, EN+RU copy v2.0.

---

## Brand positioning

**Core idea:** Coaching for people who do it their own way. Not the easy road — the right one. For people who act even when it's scary, even when people around them don't understand or judge.

**Varvara's personal story that underpins everything:**
- Left Russia at 16 alone for a student exchange — new country, new language, no support system
- Switched from humanities to tech when no one around her got it — built a career there
- SAP STAR student, now at TUM
- Languages: Russian (native), English, German — all from scratch

This is not background info. It's the reason her positioning is credible. She has literally done what her clients are trying to do.

---

## Voice & tone

**What it is:**
- Direct and confident — states things, doesn't hedge
- Peer-to-peer — not expert talking down to client
- Personal — specific details, real situations
- Honest about what coaching is and isn't

**What it is NOT:**
- No coaching jargon: no "journey", "transformation", "unlock your potential", "safe space" as a selling point
- No cheerleading: no "you've got this!", no hollow positivity
- No corporate: no "strategic partnership", "roadmap to success"
- No therapy-speak: no "processing", "healing", "inner work"
- Not Dasha Rusetskaya's website — her site was an early visual reference, but the voice and positioning must be Varvara's own

**Pain points are written as observations, not diagnoses.** "You've been at a crossroads so long it's starting to feel like home" — not "Do you feel stuck and don't know where to turn?"

---

## Design system (summary — full version in DESIGN.md)

**Colors:**
- Page bg: `#FAFAF6` (warm cream)
- Section alternate: `#F5F3EC` (deeper cream)
- Navy: `#0F1F3D` — headlines, body text, buttons, dark cards
- Cobalt accent: `#2952A3` — EB Garamond moments, bullet dots, links
- Light cobalt: `#B8CAEA` — soft backgrounds
- Surface: `#FFFFFF` — cards
- Text secondary: `#5A5A4A` — captions, labels

**Fonts:**
- `Lexend` — everything: headlines (800), card heads (700), body (400), UI
- `EB Garamond italic` — accent only, max 3–4 times per page: sub-labels ("with Varvara Sharova"), pull-quotes, 1–3 word cursive highlights. Never upright. Never longer than one line.

**No:** gradients, pure black, orange, decorative shapes, icon overload.

**Cards:** 20px radius, white bg, subtle shadow. Dark cards: navy bg, cream text.
**Buttons:** 100px radius pill, navy bg, cream text, Lexend 700 uppercase.

---

## Site sections (in order)

1. **Nav** — wordmark left, links center, "APPLY FOR A SPOT" CTA right (pro bono) / "BOOK A CALL" (paid)
2. **Hero** — headline + sub-label + body + CTA left, portrait photo right
3. **Pain points** — headline + 6 numbered cards + photo/quote card right
4. **What is coaching** — pill label + left card (explanation) + right column (dark card + "this is not" card)
5. **Who it's for** — sticky left label + 5 audience cards right (Ready for change / Internationals / Experts / ADHD+ASD / Founders)
6. **Testimonials** — placeholder until real ones exist
7. **About** — headline + 2 cards left (I've been where you are / Now) + photo right
8. **How it works** — 4 steps left + pro bono card right (or pricing card when paid)
9. **Waitlist** — dark navy section, email capture
10. **FAQ** — accordion, 7 questions
11. **Application form** — 4 questions
12. **Footer** — navy bg

---

## Pro bono vs paid — what changes

When Varvara registers as Selbstständige, only these 6 things change:

| Element | Pro bono | Paid |
|---|---|---|
| Nav CTA | APPLY FOR A SPOT | BOOK A CALL |
| Hero CTA | APPLY FOR A PRO BONO SPOT | BOOK A FREE INTRO CALL |
| Section 7 card | Pro bono card | Pricing card (€65/€250/€500) |
| FAQ | Includes pro bono questions | Replaces with payment question |
| Testimonials | Placeholder | Real ones |
| Footer note | "Zero cost — for now" | Remove |

Also add Impressum + Datenschutz pages when going paid (German legal requirement).

---

## Pricing (paid version)

- 1 session: €65
- 4 sessions: €250 (€62.50/session)
- 8 sessions: €500 (€62.50/session)
- 50 min sessions, online via Zoom, weekly or bi-weekly

---

## Current hero copy (approved)

**Headline:** COACHING FOR PEOPLE WHO DO IT THEIR OWN WAY
**Sub-label (EB Garamond italic, cobalt):** with Varvara Sharova
**Body:** Figuring out your own path is harder than following someone else's. Coaching is how you do it without losing your way.
**CTA:** APPLY FOR A PRO BONO SPOT

---

## Languages

Site is English-first. Russian version of all copy exists in `website_copy_EN_RU.md` (in outputs, also on Miro). When adding Russian, use the same tone — direct, no softening, contractions feel natural in Russian too ("ты" not "вы" form for copy, though sessions can be either).

---

## Two languages — how the build works

The site is two real pages, not one page with a JS toggle:

- `/` → `index.html` — English, **the single source of truth for all markup**
- `/ru/` → `ru/index.html` — Russian, **generated, never edit by hand**

Translations live in `i18n-ru.json`. Markup carries `data-i18n="key"` attributes
(also `data-i18n-href`, `data-i18n-placeholder`, `data-i18n-aria-label`).

After changing `index.html` or `i18n-ru.json`, always run:

```bash
node build-ru.mjs
```

It rebuilds `ru/index.html`: swaps text, sets `lang="ru"`, the Russian title and
description, points canonical at `/ru/`, flips the language switcher's active
state, and rewrites relative asset paths to absolute (the Russian page is one
level deep). It warns about translation keys with no matching markup.

Both pages carry `hreflang` alternates so search engines index them separately.
The apply button points at a different Google Form per language.

**If you edit `index.html` and forget to rebuild, the Russian page silently goes
stale.** Rebuild and commit both.

---

## ICF naming rules (ethics — do not violate)

Until Varvara holds the Level 2 certificate, the site must say **"coach practicing to ICF standards"** — never "ICF coach", "ICF Level 2 coach" or "certified coach". Ladder (per ICF Code of Ethics 5.1 and Psychodemia handbook):

1. During training: "coach practicing to ICF standards" ← **current**
2. After Level 2 certificate: "certified coach (ICF Level 2 program)"
3. After ICF ACC/PCC credential: "ICF certified coach, ACC/PCC"

Also: never promise unconditional confidentiality ("always") — the ICF code requires stating legal exceptions.

---

## What NOT to do

- Don't suggest copy that sounds like a generic coaching site
- Don't reference Dasha Rusetskaya's site structure or phrasing
- Don't add gradients, shadows, or decorative elements
- Don't use pure black (#000000) — always navy (#0F1F3D)
- Don't make the copy softer or more reassuring than it currently is
- Don't add "journey", "transformation", "unlock", "passion", "excited to share"
- Don't suggest Inter as a font — the site uses Lexend + EB Garamond
- When editing HTML, preserve all existing class names and Tailwind utilities unless specifically asked to change them

---

## German legal (for when going paid)

Full instructions in the Miro board doc "🇩🇪 German Legal Compliance". Summary:
- Impressum page required (§5 TMG) — full name, address, phone, email, Steuernummer
- Datenschutzerklärung required (GDPR)
- Google Fonts must be self-hosted (LG München I precedent)
- Cookie banner only needed if using non-essential cookies (Plausible/Fathom = no banner needed)
- Widerrufsbelehrung for online bookings
