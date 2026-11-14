// Generates ru/index.html from index.html + i18n-ru.json.
//
// index.html is the single source of truth for markup. The Russian page is a
// build artifact: never edit ru/index.html by hand, edit index.html or the
// translations and re-run `node build-ru.mjs`.

import fs from 'fs';

const SITE = 'https://varvarasharova.com';

const src = fs.readFileSync('index.html', 'utf8');
const { title: ruTitle, strings: ru, description: ruDescription } =
  JSON.parse(fs.readFileSync('i18n-ru.json', 'utf8'));

// Replace the inner HTML of the element carrying data-<attr>="<key>".
// Scans for the matching close tag so nested markup (e.g. <em> in headlines)
// survives intact.
function replaceInner(html, key, value) {
  const marker = `data-i18n="${key}"`;
  const at = html.indexOf(marker);
  if (at === -1) return { html, found: false };

  const open = html.lastIndexOf('<', at);
  const tag = html.slice(open + 1).match(/^([a-zA-Z0-9]+)/)[1];
  const openEnd = html.indexOf('>', at);

  let depth = 1;
  let i = openEnd + 1;
  while (depth > 0 && i < html.length) {
    const next = html.indexOf('<', i);
    if (next === -1) break;
    if (html.startsWith(`</${tag}`, next)) depth--;
    else if (html.startsWith(`<${tag}`, next) &&
             /[\s>/]/.test(html[next + tag.length + 1] || '')) depth++;
    if (depth === 0) {
      return { html: html.slice(0, openEnd + 1) + value + html.slice(next), found: true };
    }
    i = next + 1;
  }
  return { html, found: false };
}

// Removes an element (and its children) marked data-omit-ru — things that
// belong on the English page but not the Russian one.
function dropOmitted(html) {
  let out = html;
  let guard = 0;
  while (out.includes('data-omit-ru') && guard++ < 50) {
    const at = out.indexOf('data-omit-ru');
    const open = out.lastIndexOf('<', at);
    const tag = out.slice(open + 1).match(/^([a-zA-Z0-9]+)/)[1];
    const openEnd = out.indexOf('>', at);
    let depth = 1, i = openEnd + 1, cut = -1;
    while (depth > 0 && i < out.length) {
      const next = out.indexOf('<', i);
      if (next === -1) break;
      if (out.startsWith(`</${tag}`, next)) depth--;
      else if (out.startsWith(`<${tag}`, next) &&
               /[\s>/]/.test(out[next + tag.length + 1] || '')) depth++;
      if (depth === 0) { cut = out.indexOf('>', next) + 1; break; }
      i = next + 1;
    }
    if (cut === -1) break;
    out = out.slice(0, open).replace(/\s+$/, '\n') + out.slice(cut);
  }
  return out;
}

let out = src;
const missing = [];
const unused = new Set(Object.keys(ru));

// 1. Text content
for (const key of Object.keys(ru)) {
  if (!out.includes(`data-i18n="${key}"`)) continue;
  let guard = 0;
  while (out.includes(`data-i18n="${key}"`) && guard++ < 20) {
    const before = out;
    const r = replaceInner(out, key, ru[key]);
    if (!r.found) break;
    // Neutralise the marker so repeated keys (e.g. navCta) all get replaced.
    out = r.html.replace(`data-i18n="${key}"`, `data-i18n-done="${key}"`);
    unused.delete(key);
    if (out === before) break;
  }
}
out = out.replace(/data-i18n-done=/g, 'data-i18n=');

// 2. Attributes
for (const [attr, dataAttr] of [
  ['placeholder', 'data-i18n-placeholder'],
  ['aria-label', 'data-i18n-aria-label'],
  ['href', 'data-i18n-href'],
]) {
  out = out.replace(
    new RegExp(`(<[^>]*?)${dataAttr}="([^"]+)"([^>]*?)>`, 'g'),
    (whole, pre, key, post) => {
      if (!ru[key]) return whole;
      unused.delete(key);
      const re = new RegExp(`(\\s${attr}=")[^"]*(")`);
      const replaced = (pre + post).match(re)
        ? (pre + post).replace(re, `$1${ru[key]}$2`)
        : `${pre}${post} ${attr}="${ru[key]}"`;
      return `${replaced.replace(/\s+$/, '')} ${dataAttr}="${key}">`;
    }
  );
}

// 3. Document language, title, description
out = out.replace('<html class="light" lang="en">', '<html class="light" lang="ru">');
out = out.replace(
  /<title id="page-title">[^<]*<\/title>/,
  `<title id="page-title">${ruTitle}</title>`
);
if (ruDescription) {
  out = out.replace(
    /(<meta name="description" content=")[^"]*(")/,
    `$1${ruDescription}$2`
  );
}

// 4. Canonical points at the Russian page; alternates stay as they are
out = out.replace(
  `<link rel="canonical" href="${SITE}/"/>`,
  `<link rel="canonical" href="${SITE}/ru/"/>`
);

// 5. Drop English-only elements
out = dropOmitted(out);

// 5b. Russian-only elements: show them, and load the hero avatar eagerly
//     (it is lazy in index.html because it is hidden on the English page)
out = out.replace(/\s+data-ru-only(?=[\s>])/g, '');
out = out.replace(
  '<img alt="" src="hero-cutout.webp" width="1080" height="1080" loading="lazy"',
  '<img alt="" src="hero-cutout.webp" width="1080" height="1080"'
);

// 6. Relative asset paths — the Russian page lives one level deep
for (const asset of [
  'favicon.svg', '1.jpg', '2.jpg', '3.jpg',
  'life-leaves.jpg', 'life-tum.jpg', 'life-bike.jpg', 'life-cliffs.jpg', 'hero-cutout.webp',
  'impressum.html', 'datenschutz.html',
]) {
  out = out.replaceAll(`href="${asset}"`, `href="/${asset}"`);
  out = out.replaceAll(`src="${asset}"`, `src="/${asset}"`);
}
out = out.replaceAll("url('fonds/", "url('/fonds/");

// 7. Report and write
for (const key of unused) missing.push(key);
if (missing.length) {
  console.warn(`⚠️  ${missing.length} перевод(ов) не нашли места в разметке:`);
  console.warn('   ' + missing.join(', '));
}
if (/data-i18n(-placeholder|-aria-label|-href)?="/.test(out)) {
  const left = [...out.matchAll(/data-i18n="([^"]+)"/g)]
    .map(m => m[1])
    .filter(k => ru[k] && !out.includes(ru[k]));
  if (left.length) console.warn(`⚠️  без перевода в выводе: ${left.join(', ')}`);
}

fs.mkdirSync('ru', { recursive: true });
fs.writeFileSync('ru/index.html', out);

const cyrillic = (out.match(/[а-яё]/gi) || []).length;
console.log(`✅ ru/index.html — ${out.length} байт, кириллических символов: ${cyrillic}`);
