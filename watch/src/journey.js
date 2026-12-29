// The page is one day. A loop of stops: the hero just before sunrise, then the hours from 06:00 to midnight.
// `pos` counts stops and never wraps. Hours have meaning only modulo 24.
import { PROJECTS } from './data.js';

const one = (section, hour, title, year = 2026) => ({ section, hour, slug: section, title, year });
export const STOPS = [one('hero', 4 + 50 / 60, 'Vidhan Mertiya'), one('training', 6, 'Education', 2022), one('record', 9, 'Work'), one('missions', 12, 'Projects'), one('intel', 22.5, 'GitHub'), one('offduty', 23, 'Off duty'), one('contact', 24, 'Contact')];
// The afternoon belongs to the projects: the first one is at 13:00, and the last one is at 22:00.
export const projectHour = (i) => 13 + i;
export const projectAt = (hour) => { const i = Math.round(mod(hour, 24) - 13); return mod(hour, 24) >= 12.5 && i < PROJECTS.length && mod(hour, 24) < 22.25 ? i : -1; };
export const COUNT = STOPS.length;
export const mod = (x, n) => ((x % n) + n) % n;
export const stopAt = (pos) => STOPS[mod(Math.round(pos), COUNT)];
export const firstOf = (section) => STOPS.findIndex((s) => s.section === section);
export const bySlug = (slug) => { const i = STOPS.findIndex((s) => s.slug === slug); return i > 0 ? i : firstOf(slug); };
export const nearest = (x, to, lap) => x + lap * Math.round((to - x) / lap);

// The hands take the short way between two stops, so the hour hand never makes more than one turn.
export function hourAt(pos) { const k = Math.floor(pos), a = STOPS[mod(k, COUNT)].hour, b = STOPS[mod(k + 1, COUNT)].hour; return a + (nearest(b, a, 24) - a) * (pos - k); }
// All the hours between the first stop and `pos`. It never wraps, so a difference of two gives the way that the hands still have to go.
const STEPS = STOPS.map((s, k) => { const b = STOPS[(k + 1) % COUNT].hour; return nearest(b, s.hour, 24) - s.hour; }), LAP = STEPS.reduce((a, b) => a + b, 0);
export function span(pos) { const k = Math.floor(pos), i = mod(k, COUNT); return Math.floor(k / COUNT) * LAP + STEPS.slice(0, i).reduce((a, b) => a + b, 0) + STEPS[i] * (pos - k); }

// The sky keeps the moon up until the hero's time. Then the whole dawn happens on the way to 06:00, and it hurries through the dark between moonset and first light.
const DAWN = [[0, 0], [STOPS[0].hour, 1.5], [5.3, 3.5], [5.42, 5.3], [6, 6]];
export const skyAt = (hour) => { const h = mod(hour, 24); if (h >= 6) return h; const k = DAWN.findIndex((x) => x[0] > h), [a, b] = DAWN[k - 1], [c, d] = DAWN[k]; return b + (d - b) * (h - a) / (c - a); };

// The stop for a time that the visitor sets by hand. The small hours belong to midnight or to dawn, whichever is closer.
export function posFor(hour, near) {
  let h = mod(hour, 24); if (h < 6) h = h < 3 ? 24 : 6;
  let k = 1; while (k < COUNT - 1 && STOPS[k + 1].hour <= h) k++;
  return nearest(k, near, COUNT);
}
