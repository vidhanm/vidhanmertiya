// How much work the device gets. 3: a computer. 2: a phone. 1: a phone that needs help. 0: the normal page, without 3D.
const KEY = 'watch-tier', LIVE = 'watch-live', WEEK = 6048e5, coarse = matchMedia('(pointer: coarse)').matches, top = coarse ? 2 : 3;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, write = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* private mode */ } };
const asked = new URLSearchParams(location.search).get('tier'), kept = read(KEY), dead = read(LIVE);
let tier = asked !== null ? Math.max(0, Math.min(3, +asked || 0)) : kept && Date.now() - kept.at < WEEK ? Math.min(top, kept.tier) : top;
const lower = () => { tier = Math.max(0, tier - 1); write(KEY, { tier, at: Date.now() }); };

// On a local network the phone tells the server what it does, so that I can read it on the computer.
const DEV = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname), t0 = performance.now();
export function note(what, more = '') { if (DEV) fetch('/note', { method: 'POST', body: `${Math.round(performance.now() - t0)} ms  tier ${tier}  ${what} ${typeof more === 'string' ? more : JSON.stringify(more)}`, keepalive: true }).catch(() => {}); }
if (DEV) { addEventListener('error', (e) => note('ERROR', `${e.message} ${e.filename}:${e.lineno}`)); addEventListener('unhandledrejection', (e) => note('REJECTED', String(e.reason?.stack || e.reason))); }

// The mark stays only when the browser dies while the visitor looks at the page. Then the next visit begins with less work.
if (asked === null && coarse && dead && Date.now() - dead < 6e5) { note('the last visit died'); lower(); }
write(LIVE, null); let beat = 0;
export const alive = () => { clearInterval(beat); beat = 0; write(LIVE, null); };
const live = () => { if (beat || !coarse || !tier) return; write(LIVE, Date.now()); beat = setInterval(() => write(LIVE, Date.now()), 5000); };
live(); addEventListener('pagehide', alive); addEventListener('pageshow', live); document.addEventListener('visibilitychange', () => (document.hidden ? alive() : live()));

export const TIER = tier, PHONE = tier < 3;
// The graphics chip gave up: start again with less work. Each reload goes one step down, so this always ends.
let failed = false; export function fail(why) { if (failed) return; failed = true; note('FAILED', why); alive(); if (asked !== null) return; lower(); location.reload(); }
