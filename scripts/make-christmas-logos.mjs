#!/usr/bin/env node
/**
 * Makes the two Christmas logos from one piece of artwork drawn on black.
 * Ported from the PrimeTrack Nigeria site, December 2026; the method is the
 * same, only the paths and notes differ.
 *
 *   onDark   src/assets/christmas/primetrack-logo-christmas.png
 *            White wordmark, for the header over dark sections and the
 *            footer. Black is keyed out to transparency (exact on any dark
 *            ground). On this site the default logo is a black wordmark that
 *            needs a white plate on dark surfaces; while the season is on the
 *            plate goes clear and this version is shown on the dark instead.
 *   onLight  src/assets/christmas/primetrack-logo-light-christmas.png
 *            Black wordmark, for the header over light sections. The white
 *            wordmark and white ring arc become black (the default logo's
 *            ink), orange is left exactly as drawn, and the hat is kept solid
 *            with its own shading. Keyed out from black, white fur would turn
 *            into see-through white and vanish on a white bar.
 *
 * Both files get the same crop, so the fit in src/config/season.ts serves
 * both. A new artwork needs refitting: see the note there.
 *
 * The artwork PrimeTrack supplied is kept beside the outputs, in
 * src/assets/christmas/source/ (not served; only the two PNGs are used).
 *
 * Run: node scripts/make-christmas-logos.mjs src/assets/christmas/source/primetrack-christmas-artwork-on-black.webp
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) {
  console.error('Usage: node scripts/make-christmas-logos.mjs path/to/artwork-on-black.png');
  process.exit(1);
}
const outDark = fileURLToPath(new URL('../src/assets/christmas/primetrack-logo-christmas.png', import.meta.url));
const outLight = fileURLToPath(new URL('../src/assets/christmas/primetrack-logo-light-christmas.png', import.meta.url));

const FLOOR = 6; // compression noise on the black ground
const WIDTH = 720; // stored width; the site serves small WebPs from it
const INK = [0, 0, 0]; // the default logo's wordmark colour

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const N = W * H;

const keyedAlpha = (m) => (m <= FLOOR ? 0 : Math.min(255, Math.round(((m - FLOOR) / (255 - FLOOR)) * 255)));
/* Hat red, not brand orange: orange has green at ~40% of its red. */
const isRed = (r, g, b) => r > 30 && g < r * 0.25 && b < r * 0.3;
const isNeutral = (r, g, b) => {
  const max = Math.max(r, g, b);
  return max > 0 && (max - Math.min(r, g, b)) / max < 0.35;
};
const dilate = (mask, radius, blocked) => {
  const out = new Uint8Array(N);
  for (let p = 0; p < N; p++) {
    if (!mask[p]) continue;
    const x = p % W, y = (p - x) / W;
    for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (!blocked || !blocked[n]) out[n] = 1;
    }
  }
  return out;
};

/* ---- Find the hat. Bright fur and red cloth are labelled into connected
   shapes; the hat is the large one that is largely red. Fur is counted from
   80 brightness up because at lower levels the pompom's soft edge touches
   the "P" of the wordmark. Everything else white (letters, ring arc) is ink
   and is protected, with a 2px margin, from the hat. */
const CORE = 80;
const solid = new Uint8Array(N);
for (let p = 0; p < N; p++) {
  const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
  if ((Math.max(r, g, b) > CORE && isNeutral(r, g, b)) || isRed(r, g, b)) solid[p] = 1;
}
const label = new Int32Array(N);
const stack = new Int32Array(N);
const hatCore = new Uint8Array(N);
const inkCore = new Uint8Array(N);
let next = 0;
for (let p = 0; p < N; p++) {
  if (!solid[p] || label[p]) continue;
  next++;
  let top = 0, reds = 0;
  const members = [];
  stack[top++] = p;
  label[p] = next;
  while (top) {
    const q = stack[--top];
    members.push(q);
    if (isRed(data[q * 3], data[q * 3 + 1], data[q * 3 + 2])) reds++;
    const x = q % W, y = (q - x) / W;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx;
      if (solid[n] && !label[n]) { label[n] = next; stack[top++] = n; }
    }
  }
  const size = members.length;
  const target = size > N * 0.01 && reds > size * 0.15 ? hatCore : reds < size * 0.5 ? inkCore : null;
  if (target) for (const q of members) target[q] = 1;
}
const protect = dilate(inkCore, 2);

/* Grow the hat from its core through its own dimmer fur and darker cloth,
   never into protected ink or across the black ground. */
const hatZone = new Uint8Array(N);
let top = 0;
for (let p = 0; p < N; p++) if (hatCore[p] && !protect[p]) { hatZone[p] = 1; stack[top++] = p; }
while (top) {
  const q = stack[--top];
  const x = q % W, y = (q - x) / W;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const n = ny * W + nx;
    if (hatZone[n] || protect[n]) continue;
    const r = data[n * 3], g = data[n * 3 + 1], b = data[n * 3 + 2];
    if (Math.max(r, g, b) > FLOOR && (isNeutral(r, g, b) || isRed(r, g, b))) { hatZone[n] = 1; stack[top++] = n; }
  }
}
/* Two more pixels for the soft edge and small dark folds. */
const hatFinal = dilate(hatZone, 2, protect);

/* ---- Paint both versions. */
const dark = Buffer.alloc(N * 4);
const light = Buffer.alloc(N * 4);
let hatPixels = 0;
for (let p = 0; p < N; p++) {
  const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
  const m = Math.max(r, g, b);
  const a = keyedAlpha(m);
  const k = a ? 255 / a : 0;
  const unpre = [Math.min(255, Math.round(r * k)), Math.min(255, Math.round(g * k)), Math.min(255, Math.round(b * k))];
  dark.set([...unpre, a], p * 4);

  if (hatFinal[p]) {
    // Solid from 40% brightness up, so the fur keeps its grey shading.
    const ha = m <= FLOOR ? 0 : Math.min(255, Math.round(((m - FLOOR) / (255 - FLOOR)) * 255 * 2.5));
    const hk = ha ? 255 / ha : 0;
    light.set([Math.min(255, Math.round(r * hk)), Math.min(255, Math.round(g * hk)), Math.min(255, Math.round(b * hk)), ha], p * 4);
    if (hatZone[p]) hatPixels++;
  } else if (isNeutral(r, g, b)) {
    light.set([...INK, a], p * 4); // wordmark and white arc: black ink, same edges
  } else {
    light.set([...unpre, a], p * 4); // orange and the red pin, as drawn
  }
}

/* ---- Same crop for both: the artwork's extent, plus 4px. */
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let p = 0; p < N; p++) {
  if (dark[p * 4 + 3] <= 8) continue;
  const x = p % W, y = (p - x) / W;
  if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
}
x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(W - 1, x1 + 4); y1 = Math.min(H - 1, y1 + 4);
const crop = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };

for (const [buf, out] of [[dark, outDark], [light, outLight]]) {
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
    .extract(crop)
    .resize({ width: WIDTH })
    .png({ compressionLevel: 9 })
    .toFile(out);
}
console.log(`Crop ${JSON.stringify(crop)}; hat ${hatPixels} px (${((hatPixels / N) * 100).toFixed(1)}% of the artwork).`);
console.log(`Wrote ${outDark}\nWrote ${outLight}`);
