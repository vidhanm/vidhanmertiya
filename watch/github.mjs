// node watch/github.mjs   -> refreshes watch/src/github.json from the public GitHub page
import { writeFileSync } from 'node:fs';
const user = 'vidhanm', get = async (u) => { const r = await fetch(u, { headers: { 'user-agent': 'portfolio-build' } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
const [html, info] = await Promise.all([get(`https://github.com/users/${user}/contributions`).then((r) => r.text()), get(`https://api.github.com/users/${user}`).then((r) => r.json())]);
const count = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)/g)].map(([, id, text]) => [id, /^No /.test(text) ? 0 : +text.split(' ')[0].replace(/,/g, '')]));
const days = [...html.matchAll(/data-date="([\d-]+)" id="(contribution-day-component-[\d-]+)"/g)].map(([, date, id]) => [date, count[id]]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
if (days.length < 360 || days.some((d) => !Number.isInteger(d[1]))) throw new Error('GitHub changed its page. The old file stays.');
const n = days.map((d) => d[1]); let run = 0, streak = 0; for (const x of n) { run = x ? run + 1 : 0; streak = Math.max(streak, run); }
const top = n.indexOf(Math.max(...n)), out = { from: days[0][0], to: days.at(-1)[0], total: n.reduce((a, b) => a + b, 0), active: n.filter(Boolean).length, streak, best: { date: days[top][0], count: n[top] }, repos: info.public_repos, days: n };
writeFileSync(new URL('./src/github.json', import.meta.url), JSON.stringify(out)); console.log({ ...out, days: n.length });
