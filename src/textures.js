import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  Procedural PBR texture library                                     */
/*  Everything is generated at runtime (no external image requests)    */
/*  using tileable noise + canvas drawing, then cached as CanvasTexture */
/* ------------------------------------------------------------------ */

function hash2i(x, y, seed) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Seamlessly tileable value-noise fbm field in [0,1]. */
function tileField(size, period, octaves, seed, gain = 0.5, stretchX = 1, stretchY = 1) {
  const out = new Float32Array(size * size);
  let amp = 1, norm = 0, p = period;
  for (let o = 0; o < octaves; o++) {
    const gx = Math.max(2, Math.min(256, Math.round(p * stretchX)));
    const gy = Math.max(2, Math.min(256, Math.round(p * stretchY)));
    const grid = new Float32Array(gx * gy);
    for (let y = 0; y < gy; y++) for (let x = 0; x < gx; x++) grid[y * gx + x] = hash2i(x, y, seed + o * 977);
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * gy, iy = Math.floor(fy), y0 = iy % gy, y1 = (y0 + 1) % gy, ty = fy - iy;
      const sy = ty * ty * (3 - 2 * ty);
      const row0 = y0 * gx, row1 = y1 * gx, row = y * size;
      for (let x = 0; x < size; x++) {
        const fx = (x / size) * gx, ix = Math.floor(fx), x0 = ix % gx, x1 = (x0 + 1) % gx, tx = fx - ix;
        const sx = tx * tx * (3 - 2 * tx);
        const a = grid[row0 + x0], b = grid[row0 + x1], c = grid[row1 + x0], d = grid[row1 + x1];
        const v = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
        out[row + x] += v * amp;
      }
    }
    norm += amp; amp *= gain; p *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= norm;
  return out;
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));

function makeCanvas(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  return c;
}

function toTexture(canvas, { srgb = false, repeat = 1, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (Array.isArray(repeat)) t.repeat.set(repeat[0], repeat[1]);
  else t.repeat.set(repeat, repeat);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function normalCanvas(height, size, strength) {
  const c = makeCanvas(size, size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const yu = (y - 1 + size) % size, yd = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xl = (x - 1 + size) % size, xr = (x + 1) % size;
      const dx = (height[y * size + xr] - height[y * size + xl]) * strength;
      const dy = (height[yd * size + x] - height[yu * size + x]) * strength;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + 1);
      const i = (y * size + x) * 4;
      img.data[i] = byte(-dx * inv * 0.5 + 0.5);
      img.data[i + 1] = byte(dy * inv * 0.5 + 0.5);
      img.data[i + 2] = byte(inv * 0.5 + 0.5);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function grayCanvas(field, size, lo, hi) {
  const c = makeCanvas(size, size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < field.length; i++) {
    const v = byte(lo + (hi - lo) * clamp01(field[i]));
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/** Draw a short line with wrapped copies near the edges so textures tile cleanly. */
function wrappedStroke(ctx, size, x, y, x2, y2, style, lw) {
  ctx.strokeStyle = style; ctx.lineWidth = lw; ctx.lineCap = 'round';
  const xs = [x], ys = [y];
  const m = 20;
  if (x < m) xs.push(x + size); else if (x > size - m) xs.push(x - size);
  if (y < m) ys.push(y + size); else if (y > size - m) ys.push(y - size);
  for (const dx of xs) for (const dy of ys) {
    ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x2 + dx, y2 + dy); ctx.stroke();
  }
}

/* ------------------------------------------------------------------ */
/*  Shared mulberry PRNG (local so we don't depend on world.js)        */
/* ------------------------------------------------------------------ */
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ================================================================== */
/*  TERRAIN                                                            */
/* ================================================================== */
let _terrain = null;
export function terrainMaps() {
  if (_terrain) return _terrain;
  const S = 512;
  const fMacro = tileField(S, 4, 4, 101);
  const fMid = tileField(S, 18, 4, 217);
  const fFine = tileField(S, 72, 2, 331);
  const height = new Float32Array(S * S);
  for (let i = 0; i < height.length; i++) height[i] = fMacro[i] * 0.42 + fMid[i] * 0.34 + fFine[i] * 0.24;

  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = y * S + x, n = height[i], patch = fMacro[i], mid = fMid[i], fine = fFine[i];
      // Mostly neutral micro-variation; the terrain mesh vertex colours carry the hue.
      let r = 0.8 + n * 0.17 + (mid - 0.5) * 0.07;
      let g = 0.82 + n * 0.15 + (fine - 0.5) * 0.05;
      let b = 0.74 + n * 0.15 + (patch - 0.5) * 0.05;
      // dry straw patches
      if (patch > 0.61) { const t = smooth(0.61, 0.92, patch) * 0.35; r += t * 0.1; g += t * 0.04; b -= t * 0.08; }
      // damp dark soil pockets
      if (mid < 0.36) { const t = smooth(0.36, 0.12, mid) * 0.4; r -= t * 0.26; g -= t * 0.24; b -= t * 0.2; }
      const j = (i) * 4;
      img.data[j] = byte(r); img.data[j + 1] = byte(g); img.data[j + 2] = byte(b); img.data[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // grass blades, dry twigs, tiny pebbles & sparse specks
  const rand = prng(9917);
  for (let i = 0; i < 11000; i++) {
    const x = rand() * S, y = rand() * S, len = 3 + rand() * 10, ang = Math.PI * 0.5 + (rand() - 0.5) * 1.15;
    const v = 165 + rand() * 85, tint = rand();
    let col;
    if (tint < 0.5) col = `rgba(${Math.round(v * 0.86)},${Math.round(v)},${Math.round(v * 0.7)},${0.2 + rand() * 0.32})`;
    else if (tint < 0.8) col = `rgba(${Math.round(v * 0.95)},${Math.round(v * 0.98)},${Math.round(v * 0.78)},${0.16 + rand() * 0.3})`;
    else col = `rgba(${Math.round(v * 0.62)},${Math.round(v * 0.56)},${Math.round(v * 0.42)},${0.2 + rand() * 0.28})`;
    wrappedStroke(ctx, S, x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len, col, 0.65 + rand() * 1.25);
  }
  for (let i = 0; i < 420; i++) {
    const x = rand() * S, y = rand() * S, r = 0.8 + rand() * 2.1;
    const v = 120 + rand() * 80, warm = rand();
    ctx.fillStyle = `rgba(${Math.round(v + warm * 22)},${Math.round(v + warm * 12)},${Math.round(v * 0.86)},${0.35 + rand() * 0.3})`;
    for (const dx of [0, x < 6 ? S : 0, x > S - 6 ? -S : 0]) for (const dy of [0, y < 6 ? S : 0, y > S - 6 ? -S : 0]) {
      if ((dx || dy) && !(dx === 0 || dy === 0)) continue;
      ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill();
    }
  }

  const rough = new Float32Array(S * S);
  for (let i = 0; i < rough.length; i++) rough[i] = 0.78 + fMacro[i] * 0.1 + fFine[i] * 0.12;

  const repeat = 40;
  _terrain = {
    map: toTexture(c, { srgb: true, repeat, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 34), { repeat, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0.7, 1), { repeat, aniso: 4 }),
  };
  return _terrain;
}

/* ================================================================== */
/*  PAINTED METAL                                                      */
/* ================================================================== */
let _paint = null;
export function paintMaps() {
  if (_paint) return _paint;
  const S = 256;
  const fMacro = tileField(S, 4, 4, 71);
  const fMid = tileField(S, 20, 3, 83);
  const fFine = tileField(S, 80, 1, 97);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const n = fMacro[i] * 0.45 + fMid[i] * 0.33 + fFine[i] * 0.22;
    height[i] = n;
    // subtle orange peel + dirt
    let v = 0.84 + fMacro[i] * 0.1 + (fMid[i] - 0.5) * 0.09 + (fFine[i] - 0.5) * 0.05;
    if (fMid[i] < 0.3) v -= smooth(0.3, 0.12, fMid[i]) * 0.16; // grime
    v = clamp01(v);
    const j = i * 4;
    img.data[j] = byte(v); img.data[j + 1] = byte(v * 0.995); img.data[j + 2] = byte(v * 0.985); img.data[j + 3] = 255;
    rough[i] = clamp01(0.34 + (fMacro[i] - 0.5) * 0.3 + (fMid[i] - 0.5) * 0.24 + (fMid[i] < 0.3 ? 0.18 : 0));
  }
  ctx.putImageData(img, 0, 0);
  const rand = prng(773);
  // faint scuffs, scratches and tiny paint chips
  for (let i = 0; i < 90; i++) {
    const x = rand() * S, y = rand() * S, len = 5 + rand() * 26, ang = rand() * Math.PI * 2;
    ctx.strokeStyle = `rgba(245,245,240,${0.05 + rand() * 0.13})`;
    ctx.lineWidth = 0.5 + rand() * 0.8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
  }
  for (let i = 0; i < 160; i++) {
    const x = rand() * S, y = rand() * S;
    ctx.fillStyle = `rgba(40,34,28,${0.18 + rand() * 0.3})`;
    ctx.beginPath(); ctx.arc(x, y, 0.4 + rand() * 1.3, 0, Math.PI * 2); ctx.fill();
  }
  // grime streaks
  for (let i = 0; i < 26; i++) {
    const x = rand() * S, y = rand() * S, len = 8 + rand() * 34;
    const g = ctx.createLinearGradient(x, y, x, y + len);
    g.addColorStop(0, 'rgba(35,28,20,0.22)'); g.addColorStop(1, 'rgba(35,28,20,0)');
    ctx.fillStyle = g; ctx.fillRect(x, y, 1.4 + rand() * 2.4, len);
  }
  _paint = {
    map: toTexture(c, { srgb: true, repeat: 1, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 11), { repeat: 1, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: 1, aniso: 4 }),
  };
  return _paint;
}

/* ================================================================== */
/*  BRUSHED METAL                                                      */
/* ================================================================== */
let _metal = null;
export function metalMaps() {
  if (_metal) return _metal;
  const S = 256;
  const streak = tileField(S, 5, 3, 137, 0.55, 0.28, 2.6);
  const fine = tileField(S, 40, 2, 149, 0.5, 1.4, 0.7);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const n = streak[i] * 0.68 + fine[i] * 0.32;
    height[i] = n;
    let v = 0.79 + streak[i] * 0.19 + (fine[i] - 0.5) * 0.07;
    v = clamp01(v);
    const j = i * 4;
    img.data[j] = byte(v); img.data[j + 1] = byte(v); img.data[j + 2] = byte(v * 1.01); img.data[j + 3] = 255;
    rough[i] = clamp01(0.23 + streak[i] * 0.24 + (fine[i] - 0.5) * 0.14);
  }
  ctx.putImageData(img, 0, 0);
  const rand = prng(139);
  for (let i = 0; i < 140; i++) {
    const x = rand() * S, y = rand() * S, len = 10 + rand() * 46, ang = (rand() - 0.5) * 0.35;
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? '255,255,250' : '45,48,52'},${0.06 + rand() * 0.15})`;
    ctx.lineWidth = 0.4 + rand() * 0.9;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
  }
  _metal = {
    map: toTexture(c, { srgb: true, repeat: 1, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 9), { repeat: 1, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: 1, aniso: 4 }),
  };
  return _metal;
}

/* ================================================================== */
/*  CONCRETE                                                           */
/* ================================================================== */
let _concrete = null;
export function concreteMaps() {
  if (_concrete) return _concrete;
  const S = 256;
  const fMacro = tileField(S, 4, 4, 281);
  const fMid = tileField(S, 18, 3, 293);
  const fFine = tileField(S, 70, 2, 307);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const n = fMacro[i] * 0.42 + fMid[i] * 0.34 + fFine[i] * 0.24;
    height[i] = n;
    let v = 0.6 + fMacro[i] * 0.26 + (fMid[i] - 0.5) * 0.14 + (fFine[i] - 0.5) * 0.1;
    if (fFine[i] < 0.28) v -= smooth(0.28, 0.08, fFine[i]) * 0.22; // pores
    if (fMacro[i] > 0.72) v += smooth(0.72, 0.95, fMacro[i]) * 0.1; // efflorescence
    v = clamp01(v);
    const j = i * 4;
    img.data[j] = byte(v * 1.0); img.data[j + 1] = byte(v * 0.99); img.data[j + 2] = byte(v * 0.96); img.data[j + 3] = 255;
    rough[i] = clamp01(0.8 + fMacro[i] * 0.12 + fFine[i] * 0.08);
  }
  ctx.putImageData(img, 0, 0);
  const rand = prng(311);
  // hairline cracks & stains
  for (let k = 0; k < 16; k++) {
    let x = rand() * S, y = rand() * S, ang = rand() * Math.PI * 2;
    ctx.strokeStyle = `rgba(40,38,34,${0.16 + rand() * 0.16})`; ctx.lineWidth = 0.5 + rand() * 0.7;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 9; s++) { ang += (rand() - 0.5) * 0.9; x += Math.cos(ang) * (5 + rand() * 8); y += Math.sin(ang) * (5 + rand() * 8); ctx.lineTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    const x = rand() * S, y = rand() * S, r = 6 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(45,42,36,0.16)'); g.addColorStop(1, 'rgba(45,42,36,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  _concrete = {
    map: toTexture(c, { srgb: true, repeat: 1, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 22), { repeat: 1, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: 1, aniso: 4 }),
  };
  return _concrete;
}

/* ================================================================== */
/*  HAZARD STRIPES                                                     */
/* ================================================================== */
let _hazard = null;
export function hazardMaps() {
  if (_hazard) return _hazard;
  const S = 256;
  const f = tileField(S, 12, 3, 409);
  const f2 = tileField(S, 48, 2, 419);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = y * S + x;
      const phase = (x + y) % 64;
      // soft anti-aliased stripe edge
      const black = phase < 32 ? 1 : 0;
      const edge = Math.min(phase % 32, 32 - (phase % 32)) / 2.5;
      const bevel = clamp01(Math.min(1, edge));
      const wear = smooth(0.58, 0.86, f[i]) * 0.6 + smooth(0.7, 0.92, f2[i]) * 0.36;
      let r = black ? 0.075 : 0.84, g = black ? 0.08 : 0.63, b = black ? 0.09 : 0.14;
      // worn/dirty patches reveal primer grey
      r = r * (1 - wear) + 0.38 * wear; g = g * (1 - wear) + 0.36 * wear; b = b * (1 - wear) + 0.32 * wear;
      const grain = 0.86 + (f2[i] - 0.5) * 0.2 + (f[i] - 0.5) * 0.1;
      r *= grain; g *= grain; b *= grain;
      height[i] = 0.5 + (black ? -0.22 : 0.2) * bevel + (f2[i] - 0.5) * 0.18;
      rough[i] = clamp01(0.42 + wear * 0.32 + (f[i] - 0.5) * 0.2);
      const j = i * 4;
      img.data[j] = byte(r); img.data[j + 1] = byte(g); img.data[j + 2] = byte(b); img.data[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  _hazard = {
    map: toTexture(c, { srgb: true, repeat: 1, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 18), { repeat: 1, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: 1, aniso: 4 }),
  };
  return _hazard;
}

/* ================================================================== */
/*  CONVEYOR RUBBER                                                    */
/* ================================================================== */
let _rubber = null;
export function rubberMaps() {
  if (_rubber) return _rubber;
  const S = 256;
  const fine = tileField(S, 60, 2, 523);
  const scuff = tileField(S, 10, 3, 541);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = y * S + x;
      // raised transverse cleats with a subtle chevron profile
      const cy = (y + (1 - Math.abs(x / S - 0.5) * 2) * 10) % 32;
      const rib = cy < 14 ? smooth(0, 2.5, cy) * smooth(14, 11.5, cy) : 0;
      const n = fine[i] * 0.6 + scuff[i] * 0.4;
      height[i] = rib * 0.72 + n * 0.28;
      let v = 0.085 + rib * 0.075 + (n - 0.5) * 0.055;
      if (scuff[i] > 0.7) v += smooth(0.7, 0.92, scuff[i]) * 0.07; // dusty wear
      v = clamp01(v);
      const j = i * 4;
      img.data[j] = byte(v); img.data[j + 1] = byte(v * 1.02); img.data[j + 2] = byte(v * 1.06); img.data[j + 3] = 255;
      rough[i] = clamp01(0.74 + (1 - rib) * 0.08 + (n - 0.5) * 0.16 + (scuff[i] > 0.7 ? 0.08 : 0));
    }
  }
  ctx.putImageData(img, 0, 0);
  _rubber = {
    map: toTexture(c, { srgb: true, repeat: [1, 1], aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 62), { repeat: [1, 1], aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: [1, 1], aniso: 4 }),
  };
  return _rubber;
}

/* ================================================================== */
/*  BARK                                                               */
/* ================================================================== */
let _bark = null;
export function barkMaps() {
  if (_bark) return _bark;
  const S = 256;
  const grain = tileField(S, 5, 4, 601, 0.55, 2.7, 0.32);
  const fine = tileField(S, 22, 3, 613, 0.5, 2.0, 0.5);
  const lichen = tileField(S, 6, 3, 631);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const ridge = Math.abs(grain[i] - 0.5) * 2;
    const n = 1 - ridge * 0.72 + (fine[i] - 0.5) * 0.42;
    height[i] = clamp01(n);
    const v = clamp01(0.5 + n * 0.5);
    let r = 0.2 + v * 0.36, g = 0.155 + v * 0.29, b = 0.11 + v * 0.2;
    if (lichen[i] > 0.68) { const t = smooth(0.68, 0.9, lichen[i]) * 0.45; r = r * (1 - t) + 0.44 * t; g = g * (1 - t) + 0.5 * t; b = b * (1 - t) + 0.36 * t; }
    const j = i * 4;
    img.data[j] = byte(r); img.data[j + 1] = byte(g); img.data[j + 2] = byte(b); img.data[j + 3] = 255;
    rough[i] = clamp01(0.84 + (1 - n) * 0.12 + (fine[i] - 0.5) * 0.08);
  }
  ctx.putImageData(img, 0, 0);
  _bark = {
    map: toTexture(c, { srgb: true, repeat: [1, 2], aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 46), { repeat: [1, 2], aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: [1, 2], aniso: 4 }),
  };
  return _bark;
}

/* ================================================================== */
/*  FOLIAGE                                                            */
/* ================================================================== */
let _foliage = null;
export function foliageMaps() {
  if (_foliage) return _foliage;
  const S = 256;
  const fMacro = tileField(S, 5, 4, 701);
  const fLeaf = tileField(S, 22, 3, 719);
  const fFine = tileField(S, 68, 2, 733);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const clump = smooth(0.28, 0.72, fLeaf[i]);
    const n = clump * 0.68 + fFine[i] * 0.32;
    height[i] = n;
    // neutral gray-green so instance/material colors control hue
    const v = 0.5 + n * 0.5;
    const j = i * 4;
    img.data[j] = byte(v * 0.9); img.data[j + 1] = byte(v); img.data[j + 2] = byte(v * 0.78); img.data[j + 3] = 255;
    rough[i] = clamp01(0.72 + (1 - n) * 0.18 + (fMacro[i] - 0.5) * 0.1);
  }
  ctx.putImageData(img, 0, 0);
  const rand = prng(751);
  // lots of tiny leaf dabs for crisp close-up detail
  for (let i = 0; i < 2400; i++) {
    const x = rand() * S, y = rand() * S, rx = 1.2 + rand() * 3.4, ry = 0.8 + rand() * 2, ang = rand() * Math.PI;
    const lit = rand();
    ctx.fillStyle = lit > 0.55 ? `rgba(235,255,215,${0.1 + rand() * 0.18})` : `rgba(40,58,28,${0.12 + rand() * 0.18})`;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  _foliage = {
    map: toTexture(c, { srgb: true, repeat: [2, 2], aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 38), { repeat: [2, 2], aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: [2, 2], aniso: 4 }),
  };
  return _foliage;
}

/* ================================================================== */
/*  ROCK                                                               */
/* ================================================================== */
let _rock = null;
export function rockMaps() {
  if (_rock) return _rock;
  const S = 256;
  const fMacro = tileField(S, 4, 4, 809);
  const fMid = tileField(S, 14, 3, 823);
  const fFine = tileField(S, 52, 2, 839);
  const crack = tileField(S, 6, 4, 853);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const ridge = 1 - Math.abs(crack[i] - 0.5) * 2;
    const n = ridge * 0.45 + fMid[i] * 0.33 + fFine[i] * 0.22;
    height[i] = n;
    const v = clamp01(0.56 + n * 0.44);
    // warm grey stone
    const j = i * 4;
    img.data[j] = byte(v * 1.0); img.data[j + 1] = byte(v * 0.98); img.data[j + 2] = byte(v * 0.92); img.data[j + 3] = 255;
    rough[i] = clamp01(0.82 + (1 - n) * 0.14 + (fMacro[i] - 0.5) * 0.08);
  }
  ctx.putImageData(img, 0, 0);
  _rock = {
    map: toTexture(c, { srgb: true, repeat: 1, aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 42), { repeat: 1, aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: 1, aniso: 4 }),
  };
  return _rock;
}

/* ================================================================== */
/*  SANDSTONE / DISTANT SPIRES                                         */
/* ================================================================== */
let _sandstone = null;
export function sandstoneMaps() {
  if (_sandstone) return _sandstone;
  const S = 256;
  const strata = tileField(S, 5, 4, 907, 0.55, 0.32, 2.7);
  const fine = tileField(S, 24, 3, 919);
  const height = new Float32Array(S * S);
  const rough = new Float32Array(S * S);
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S);
  for (let i = 0; i < height.length; i++) {
    const band = Math.sin(strata[i] * 30.0) * 0.5 + 0.5;
    const n = strata[i] * 0.45 + fine[i] * 0.3 + band * 0.25;
    height[i] = n;
    const v = clamp01(0.56 + n * 0.44);
    const warm = strata[i];
    const j = i * 4;
    img.data[j] = byte(v * (0.92 + warm * 0.1)); img.data[j + 1] = byte(v * (0.82 + warm * 0.05)); img.data[j + 2] = byte(v * (0.68 + warm * 0.02)); img.data[j + 3] = 255;
    rough[i] = clamp01(0.86 + (1 - n) * 0.1);
  }
  ctx.putImageData(img, 0, 0);
  _sandstone = {
    map: toTexture(c, { srgb: true, repeat: [2, 2], aniso: 8 }),
    normalMap: toTexture(normalCanvas(height, S, 30), { repeat: [2, 2], aniso: 8 }),
    roughnessMap: toTexture(grayCanvas(rough, S, 0, 1), { repeat: [2, 2], aniso: 4 }),
  };
  return _sandstone;
}

/* ================================================================== */
/*  CLOUD SPRITE                                                       */
/* ================================================================== */
export function cloudTexture(seed = 1) {
  const W = 512, H = 256;
  const field = tileField(256, 5, 5, seed * 37 + 11);
  const detail = tileField(256, 14, 3, seed * 53 + 29);
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const fx = Math.floor((x / W) * 255), fy = Math.floor((y / H) * 255);
      const f = field[fy * 256 + fx], d = detail[fy * 256 + fx];
      const dx = (x / W - 0.5) / 0.47, dy = (y / H - 0.58) / 0.34;
      const fall = 1 - smooth(0.32, 1.08, Math.hypot(dx, dy));
      const dens = f * 0.72 + d * 0.28;
      const alpha = smooth(0.43, 0.66, dens) * fall;
      // vertical shading: sunlit tops, cool blue-grey bases
      const lit = smooth(0.45, 0.78, dens + (0.5 - y / H) * 0.5);
      let r = 0.63 + lit * 0.36, g = 0.69 + lit * 0.30, b = 0.79 + lit * 0.19;
      const a = clamp01(alpha * 0.94);
      const i = (y * W + x) * 4;
      img.data[i] = byte(r); img.data[i + 1] = byte(g); img.data[i + 2] = byte(b); img.data[i + 3] = byte(a);
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/* ================================================================== */
/*  GRASS TUFT CARD (alpha-tested crossed billboards)                  */
/* ================================================================== */
let _grass = null;
export function grassTexture() {
  if (_grass) return _grass;
  const W = 256, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const rand = prng(4711);
  // Draw a fan of curved, tapered blades from the root at bottom-centre.
  for (let i = 0; i < 42; i++) {
    const rootX = W * 0.5 + (rand() - 0.5) * W * 0.5;
    const h = H * (0.42 + rand() * 0.52);
    const lean = (rand() - 0.5) * W * 0.62;
    const w = 3 + rand() * 5.5;
    const curve = (rand() - 0.5) * W * 0.35;
    const tipX = rootX + lean;
    const tipY = H - h;
    const ctrlX = rootX + lean * 0.35 + curve;
    const ctrlY = H - h * 0.62;
    const hue = 78 + rand() * 34;
    const sat = 32 + rand() * 26;
    const lit = 30 + rand() * 28;
    const grad = ctx.createLinearGradient(0, H, 0, tipY);
    grad.addColorStop(0, `hsl(${hue - 8}, ${sat}%, ${lit - 12}%)`);
    grad.addColorStop(0.55, `hsl(${hue}, ${sat}%, ${lit + 4}%)`);
    grad.addColorStop(1, `hsl(${hue + 14}, ${sat + 12}%, ${lit + 20}%)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(rootX - w, H);
    ctx.quadraticCurveTo(ctrlX - w * 0.55, ctrlY, tipX, tipY);
    ctx.quadraticCurveTo(ctrlX + w * 0.55, ctrlY, rootX + w, H);
    ctx.closePath();
    ctx.fill();
    // occasional pale seed head
    if (rand() > 0.82) {
      ctx.fillStyle = `hsla(${hue + 18}, ${sat + 15}%, ${lit + 34}%, 0.9)`;
      ctx.beginPath();
      ctx.ellipse(tipX, tipY + 4, 2.2 + rand() * 1.8, 6 + rand() * 5, lean * 0.004, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // fade roots into the ground tone
  const root = ctx.createLinearGradient(0, H - 30, 0, H);
  root.addColorStop(0, 'rgba(35,45,20,0)');
  root.addColorStop(1, 'rgba(30,38,18,0.55)');
  ctx.fillStyle = root; ctx.fillRect(0, H - 30, W, 30);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.premultiplyAlpha = false;
  t.needsUpdate = true;
  _grass = t;
  return t;
}

/* ================================================================== */
/*  ENVIRONMENT MAP (procedural equirectangular sky/ground -> PMREM)   */
/* ================================================================== */
export function createEnvironmentMap(renderer) {
  if (!renderer) return null;
  const W = 512, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  // vertical sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0.0, '#2a5c9e');
  sky.addColorStop(0.28, '#5f96ca');
  sky.addColorStop(0.46, '#b7d5e6');
  sky.addColorStop(0.5, '#e8e2cd');
  sky.addColorStop(0.53, '#8d9983');
  sky.addColorStop(0.72, '#4d5d3f');
  sky.addColorStop(1.0, '#2c3628');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // warm horizon glow around the sun azimuth
  const sunDir = new THREE.Vector3(-32, 50, 30).normalize();
  const sunU = (Math.atan2(sunDir.z, sunDir.x) / (Math.PI * 2) + 0.5) * W;
  const sunV = (0.5 - Math.asin(sunDir.y) / Math.PI) * H;
  const glow = ctx.createRadialGradient(sunU, sunV, 0, sunU, sunV, W * 0.42);
  glow.addColorStop(0, 'rgba(255,244,214,0.95)');
  glow.addColorStop(0.08, 'rgba(255,225,170,0.7)');
  glow.addColorStop(0.3, 'rgba(255,196,130,0.22)');
  glow.addColorStop(1, 'rgba(255,196,130,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  // crisp sun core
  const core = ctx.createRadialGradient(sunU, sunV, 0, sunU, sunV, W * 0.035);
  core.addColorStop(0, 'rgba(255,255,248,1)');
  core.addColorStop(0.35, 'rgba(255,246,224,0.95)');
  core.addColorStop(1, 'rgba(255,230,190,0)');
  ctx.fillStyle = core; ctx.beginPath(); ctx.arc(sunU, sunV, W * 0.04, 0, Math.PI * 2); ctx.fill();
  // darker ground bounce variation
  const grd = ctx.createLinearGradient(0, H * 0.54, W, H);
  grd.addColorStop(0, 'rgba(20,30,20,0.0)'); grd.addColorStop(1, 'rgba(20,30,20,0.35)');
  ctx.fillStyle = grd; ctx.fillRect(0, H * 0.54, W, H * 0.46);
  // soft opposite-sky cool fill patch
  const fillU = (sunU + W * 0.5) % W;
  const fill = ctx.createRadialGradient(fillU, H * 0.3, 0, fillU, H * 0.3, W * 0.3);
  fill.addColorStop(0, 'rgba(190,220,255,0.32)'); fill.addColorStop(1, 'rgba(190,220,255,0)');
  ctx.fillStyle = fill; ctx.fillRect(0, 0, W, H);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return rt.texture;
}

/** Soft radial contact-shadow alpha map shared by grounded props. */
let _contact = null;
export function contactShadowTexture() {
  if (_contact) return _contact;
  const S = 128;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.34)');
  g.addColorStop(0.8, 'rgba(0,0,0,0.08)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  _contact = new THREE.CanvasTexture(c);
  _contact.colorSpace = THREE.NoColorSpace;
  return _contact;
}
