# CLAUDE.md — Varvara Sharova Coaching Website

This file tells Claude everything it needs to know to work on this project without asking basic questions every time.

---

## Who this is for

**Varvara Sharova** — TUM student, SAP STAR student, ICF Level 2 coach in training (certification starts May 2025). Based in Munich. Coaching international clients in English and Russian. Pro bono phase is over (ended Nov 2026). Now paid or barter, terms agreed individually on the intro call — no prices published on the site. Not registered as Selbstständige and, as of Nov 2026, cannot register; see "German legal" below.

---

## What this project is

A single-page coaching website. Currently live at localhost during development. Built with HTML/CSS/JS (Tailwind). A full-screen maintenance screen is currently up on the English page only while the content is reworked (marked `data-omit-ru`, so the Russian page is open) — see the MAINTENANCE SCREEN markers in index.html.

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

1. **Nav** — wordmark left, links center, "BOOK A CALL" CTA right
2. **Hero** — EN: headline + sub-label + body + CTA left, portrait photo right. RU: no big photo — full-width headline, then a byline (small round photo + "с Варварой Шаровой" + "коуч, практикующий по стандартам ICF"), body, CTA
3. **Pain points** — headline + 6 numbered cards + photo/quote card right
4. **What is coaching** — pill label + left card (explanation) + right column (dark card + "this is not" card)
5. **Who it's for** — sticky left label + 5 audience cards right (Ready for change / Internationals / Experts / ADHD+ASD / Founders)
6. **Testimonials** — placeholder until real ones exist
7. **About** — headline + 2 cards left (I've been where you are / Now) + photo right
8. **How it works** — 4 steps left + format/terms card right (format, what's included, what's asked, terms)
9. **Waitlist** — dark navy section, email capture
10. **FAQ** — accordion, 7 questions
11. **Application form** — 4 questions
12. **Footer** — navy bg

---

## Money — current model

No prices on the site. Sessions are paid or on barter; what that means is agreed
on the intro call, before the first session. Barter is deliberately open-ended
("обсуждается индивидуально") — don't invent a fixed list of what's accepted.

Note for anyone writing copy: in Germany barter is not a way around registration.
A Tauschgeschäft counts as revenue at market value (§3 Abs. 12 UStG), so paid and
barter sit in exactly the same legal place. Keep this in mind before adding any
copy that promises sessions in exchange for anything.

## Pricing (not published)

Earlier plan, kept for reference only — these numbers are NOT on the site and
must not be added back without Varvara saying so:
€65 for one session, €250 for four, €500 for eight.
Sessions are 50 min, online via Google Meet, weekly or bi-weekly.

---

## Current hero copy (approved)

**Headline:** COACHING FOR PEOPLE WHO DO IT THEIR OWN WAY
**Sub-label (EB Garamond italic, cobalt):** with Varvara Sharova
**Body:** Figuring out your own path is harder than following someone else's. Coaching is how you do it without losing your way.
**CTA:** BOOK AN INTRO CALL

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

The two pages can differ in markup, not just text:
- `data-omit-ru` — element exists on the English page only; the build drops it.
- `data-ru-only` — element exists on the Russian page only; hidden on the English page
  by CSS, and the build strips the attribute so it shows. RU-only styling is scoped
  with `html[lang="ru"]` (see the "Russian page only" block in index.html's CSS).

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
