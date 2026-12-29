import { drawPlate } from './laser.js';
const sheet = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// A steel sheet over the preview: a frame that stays and a slab that falls. Both come from one drawing, so the grain matches.
export function preparePlate(plate) {
  const w = Math.round(plate.clientWidth * Math.min(devicePixelRatio, 2)), h = Math.round(w * 0.625);
  if (!w || plate.dataset.w === String(w) || plate.classList.contains('done')) return; plate.dataset.w = w;
  const frame = plate.querySelector('.frame'), slab = plate.querySelector('.slab'), whole = sheet(w, h), mask = sheet(w, h);
  drawPlate(whole, plate.dataset.name); drawPlate(mask, plate.dataset.name, 'keep');
  for (const [c, mode] of [[frame, 'destination-out'], [slab, 'destination-in']]) { c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(whole, 0, 0); g.globalCompositeOperation = mode; g.drawImage(mask, 0, 0); }
}
