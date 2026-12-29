// node watch/build.mjs   -> writes index.html and js/watch.js from watch/src
import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PERSON, PROJECTS, BEST, TRAINING, RECORD, LETTERBOXD } from './src/data.js';
import year from './src/github.json' with { type: 'json' };
import { STOPS, firstOf } from './src/journey.js';

const LOGOS = {
  GitHub: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  LinkedIn: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  X: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};
const root = fileURLToPath(new URL('..', import.meta.url));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const ext = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '');
const link = ([label, href], cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}"${ext(href)}>${esc(label)}</a>`;

const clock = (h) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
const num = (x) => x.toLocaleString('en-US');
const card = (slug, inner, cls = '') => `
    <article class="card${cls}" id="card-${slug}" data-stop="${STOPS.findIndex((x) => x.slug === slug)}">${inner}
    </article>`;

const project = (p) => `
    <article class="sheet project" id="project-${p.slug}" inert>
      <h2 tabindex="-1">${esc(p.name)}</h2>
      <p>${esc(p.about)}</p>
      <div class="plate" data-name="${esc(p.name)}">
        ${p.clip ? `<video src="/watch/assets/shots/${p.clip}.mp4" muted loop playsinline preload="none" aria-label="A recording of ${esc(p.name)}"></video>`
          : p.shot ? `<img src="/watch/assets/shots/${p.shot}.webp" width="1280" height="800" alt="The ${esc(p.name)} home page" loading="lazy">`
          : `<dl class="facts">${p.facts.map(([x, y]) => `<div><dt>${esc(y)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>`}
        <canvas class="frame" aria-hidden="true"></canvas><canvas class="slab" aria-hidden="true"></canvas>
        <button class="cut" type="button">Cut it open</button>
      </div>
      <p class="tech">${p.tech.map(esc).join(', ')}</p>
      <p class="go">${p.links.map((l, k) => link(l, k ? '' : 'solid')).join('')}<button class="wheel" type="button">Remove this wheel</button><button class="all" type="button">All projects</button></p>
    </article>`;

const job = (r, i) => `<li${r.logo ? ` data-job="${i}"` : ''} class="${r.now ? 'now ' : ''}${r.logo ? 'mark-row' : ''}">${r.logo ? `<img src="/watch/assets/logos/${r.logo}.png" width="48" height="48" alt="">` : ''}<h3>${r.logo ? `<button type="button">${esc(r.where)}</button>` : esc(r.where)}</h3>${r.roles.map(([role, when]) => `<p${role ? '' : ' class="bare"'}><span>${esc(role)}</span><span class="when">${esc(when)}</span></p>`).join('')}</li>`;

const row = (slug) => { const i = PROJECTS.findIndex((p) => p.slug === slug); return `<li><button type="button" data-project="${i}"><b>${esc(PROJECTS[i].name)}</b> <span>${esc(PROJECTS[i].short)}</span></button></li>`; };

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Vidhan Mertiya</title>
<meta name="description" content="${esc(PERSON.line)} The portfolio of Vidhan Mertiya, inside a watch.">
<meta name="theme-color" content="#02060a">
<meta property="og:title" content="Vidhan Mertiya">
<meta property="og:description" content="${esc(PERSON.line)}">
<link rel="canonical" href="https://vidhanmertiya.com/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://vidhanmertiya.com/">
<meta property="og:image" content="https://vidhanmertiya.com/watch/assets/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A blue and steel watch above a dark sea">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Vidhan Mertiya">
<meta name="twitter:description" content="${esc(PERSON.line)}">
<meta name="twitter:image" content="https://vidhanmertiya.com/watch/assets/card.jpg">
<link rel="icon" href="/watch/assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="/watch/assets/fonts/jost.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/watch/assets/watch.glb" as="fetch" crossorigin media="(pointer: fine)">
<link rel="preload" href="/watch/assets/watch-phone.glb" as="fetch" crossorigin media="(pointer: coarse)">
<link rel="preload" href="/watch/assets/poster.webp" as="image" media="(pointer: coarse)">
<link rel="stylesheet" href="/css/watch.css">
<script>document.documentElement.classList.add('js')</script>
<script type="module" src="/js/watch.js"></script>
</head>
<body data-phase="boot">
<canvas id="stage" aria-hidden="true"></canvas>
<canvas id="beam" aria-hidden="true"></canvas>
<div id="load" aria-hidden="true"><i></i><b></b></div>
<header>
  <a class="mark" href="#top" aria-label="Vidhan Mertiya, back to the watch"><svg viewBox="0 0 44 38" width="38" height="33" fill="none" stroke-width="4.4" stroke-miterlimit="8"><path d="M4 36V6l18 26L40 6v30" stroke="currentColor"/><path d="M12 4l10 14L32 4" stroke="#ff4a33"/></svg></a>
  <button id="sound" type="button" aria-label="Sound" aria-pressed="true" title="Sound (M)"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.6a7.6 7.6 0 0 1 0 10.8"/></g><path class="off" d="M15.8 9.6l4.8 4.8M20.6 9.6l-4.8 4.8"/></svg></button>
</header>
<div id="keys"><div aria-hidden="true"><kbd><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg></kbd><kbd><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></kbd><span>or</span><svg class="mouse" viewBox="0 0 16 30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1.2" y="1.2" width="13.6" height="21.6" rx="6.8"/><path class="wheel-dot" d="M8 6v4" stroke-width="2.4"/><path d="M5 25.500l3 3 3-3"/></svg></div><p>Press <b aria-label="the right arrow key">→</b> or scroll to begin</p></div>
<button id="skip" type="button">Skip the intro</button>
<button id="act" class="vh" type="button">Start the mission</button>
<p id="tip" aria-hidden="true"></p>
<main id="top">
  <section aria-label="Start">
    <article class="card" id="hero" data-stop="0">
      <img class="still" src="/watch/assets/still.webp" width="960" height="960" alt="A blue and steel watch above a dark sea" loading="lazy">
      <h1>${PERSON.first} ${PERSON.last}</h1>
      <p class="swipe">Swipe to begin</p>
    </article>
  </section>
  <section aria-label="Education">${card('training', `
      <h2 tabindex="-1">Education</h2>
      <ul class="jobs">${TRAINING.map(job).join('')}</ul>`)}
  </section>
  <section aria-label="Work">${card('record', `
      <h2 tabindex="-1">Work</h2>
      <ul class="jobs">${RECORD.map(job).join('')}</ul>`)}
  </section>
  <section aria-label="Projects">${card('missions', `
      <h2 tabindex="-1">Projects</h2>
      <ul class="wheels">${BEST.map(row).join('')}</ul>
      <button id="more" type="button" aria-expanded="false" aria-controls="rest">${PROJECTS.length - BEST.length} more</button>
      <ul class="wheels" id="rest" hidden>${PROJECTS.map((p) => p.slug).filter((x) => !BEST.includes(x)).map(row).join('')}</ul>`)}
  </section>
  <section aria-label="GitHub">${card('intel', `
      <h2 tabindex="-1">${num(year.total)} contributions in one year.</h2>
      <p id="day">Each bar around the watch is one day of my GitHub.</p>
      <p class="go"><a class="solid" href="https://github.com/vidhanm" target="_blank" rel="noopener">See my GitHub</a></p>`)}
  </section>
  <section aria-label="Off duty">${card('offduty', `
      <h2 tabindex="-1">Lights out.</h2>
      <p>I love watching movies. ${link(['Letterboxd', LETTERBOXD])}</p>
      <p>I'm a big fan of Steve Jobs.</p>
      <p>Build fast, ship fast, fail fast.</p>
      <p class="credit">Music: ${link(['GoldenEye 64 watch pause, remake by 777PROJEKT', 'https://www.youtube.com/watch?v=qoWCB8AUiP4'])}</p>
      <p class="hint">Turn the hands to 00:07.</p>`)}
  </section>
  <section aria-label="Contact">${card('contact', `
      <h2 tabindex="-1"><a href="mailto:${PERSON.email}">${PERSON.email.replace('@', '<wbr>@')}</a></h2>
      <p>It is <time id="ist">--:--</time> in India.</p>
      <p id="spent"></p>
      <p class="go"><button id="copy" class="solid" type="button">Copy the address</button></p>
      <p class="links">${PERSON.links.map(([name, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="${LOGOS[name]}"/></svg></a>`).join('')}</p>`)}
  </section>
</main>
${PROJECTS.map(project).join('')}
<div id="secret" class="sheet" inert>
  <h2 tabindex="-1">The name's Mertiya. Vidhan Mertiya.</h2>
  <p>You found 00:07. Few people do. Your next mission: tell me what we should build.</p>
  <p class="go"><a class="solid" href="mailto:${PERSON.email}?subject=I%20found%2000%3A07">Accept the mission</a><button id="leave" type="button">Back to the watch</button></p>
</div>
<nav id="rail" aria-label="The day">
  <ol>${STOPS.slice(1).map((x, i) => `<li data-section="${x.section}"><a href="#${x.slug}" data-stop="${i + 1}" aria-label="${clock(x.hour)}, ${esc(x.title)}"><i></i>${firstOf(x.section) === i + 1 ? `<span>${esc(x.title)}</span>` : ''}</a></li>`).join('')}</ol>
  <output id="now" aria-hidden="true"></output>
</nav>
<p id="say" class="vh" role="status"></p>
</body>
</html>
`;
// Each address carries a hash of the file. A browser can then never pair a new script with an old model or an old style sheet.
const stamped = (path) => `/${path}?v=${createHash('sha256').update(readFileSync(root + path)).digest('hex').slice(0, 10)}`;
await build({ entryPoints: [root + 'watch/src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: root + 'js/watch.js', logLevel: 'warning', define: { MODEL_URL: JSON.stringify(stamped('watch/assets/watch.glb')), PHONE_URL: JSON.stringify(stamped('watch/assets/watch-phone.glb')) } });
writeFileSync(root + 'index.html', html.replace('/css/watch.css', stamped('css/watch.css')).replace('/js/watch.js', stamped('js/watch.js')).replace('/watch/assets/watch.glb', stamped('watch/assets/watch.glb')).replace('/watch/assets/watch-phone.glb', stamped('watch/assets/watch-phone.glb')));
