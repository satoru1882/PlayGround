import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  paintMaps, metalMaps, concreteMaps, hazardMaps, rubberMaps, contactShadowTexture,
} from './textures.js';

/* ------------------------------------------------------------------ */
/*  Machine definitions                                                */
/* ------------------------------------------------------------------ */
export const SPECS = {
  miner: {
    name: 'MINER MK.1', short: 'MINER', power: 5, radius: 1.6, grid: 2,
    cost: { iron_plate: 4, concrete: 6 },
    desc: 'Extracts the resource below it. Must sit on a resource node.',
    inputs: [], output: { x: 0, y: 1.42, z: 1.78 },
  },
  smelter: {
    name: 'SMELTER', short: 'SMELTER', power: 4, radius: 1.8, grid: 2,
    cost: { iron_plate: 3, concrete: 4 },
    desc: 'Auto-smelts ore into ingots, or limestone into concrete.',
    inputs: [{ x: 0, y: 1.05, z: -1.66 }], output: { x: 0, y: 1.05, z: 1.66 },
  },
  constructor: {
    name: 'CONSTRUCTOR', short: 'CONSTRUCTOR', power: 4, radius: 1.8, grid: 2,
    cost: { iron_plate: 4, iron_rod: 4 },
    desc: 'Crafts basic parts. Pick a recipe in the build bar.',
    inputs: [{ x: 0, y: 1.05, z: -1.7 }], output: { x: 0, y: 1.05, z: 1.7 },
  },
  assembler: {
    name: 'ASSEMBLER', short: 'ASSEMBLER', power: 10, radius: 2.15, grid: 2,
    cost: { iron_plate: 6, iron_rod: 6, wire: 4 },
    desc: 'Combines two components into advanced parts.',
    inputs: [{ x: -0.85, y: 1.1, z: -1.92 }, { x: 0.85, y: 1.1, z: -1.92 }], output: { x: 0, y: 1.1, z: 1.92 },
  },
  storage: {
    name: 'STORAGE', short: 'STORAGE', power: 0, radius: 1.65, grid: 2,
    cost: { concrete: 6, iron_rod: 2 },
    desc: 'Buffers up to 120 items. Works as a pass-through container.',
    inputs: [{ x: 0, y: 1.15, z: -1.4 }], output: { x: 0, y: 1.15, z: 1.4 },
  },
  pole: {
    name: 'POWER POLE', short: 'POLE', power: 0, radius: 0.7, grid: 2,
    cost: { iron_rod: 2, concrete: 1 },
    desc: 'Extends the HUB power field by 13 m. Chain poles together.',
    inputs: [], output: null,
  },
  hub: {
    name: 'HUB', short: 'HUB', power: 0, radius: 4.8, grid: 0,
    cost: {}, desc: 'Orbital delivery point and 120 MW power source.',
    inputs: [{ x: 0, y: 1.38, z: 4.22 }], output: null,
  },
  conveyor: {
    name: 'CONVEYOR BELT', short: 'CONVEYOR', power: 0, radius: 0, grid: 0,
    cost: { iron_plate: 2 },
    desc: 'Tap a source machine, then a target machine to link them.',
  },
};

export const TOOL_ORDER = ['miner', 'smelter', 'constructor', 'assembler', 'storage', 'pole', 'conveyor', 'demolish'];

/* ------------------------------------------------------------------ */
/*  Material helpers                                                   */
/* ------------------------------------------------------------------ */
const COL = {
  orange: 0xf27a1a, orangeHi: 0xff9338, orangeDark: 0xb5540e, orangeDeep: 0x7c3a0c,
  dark: 0x23282e, darker: 0x15191d, steel: 0x8793a0, steelDark: 0x4d5863, light: 0xd3dae0,
  concrete: 0x99968e, concreteDark: 0x6d6c67, belt: 0x1c2024, rail: 0xf2a21f,
  cyan: 0x3fd8ff, green: 0x6dff92, red: 0xff5a45, amber: 0xffb347,
};

const matCache = new Map();
const PAINT_COLORS = new Set([
  COL.orange, COL.orangeHi, COL.orangeDark, COL.orangeDeep,
  COL.dark, COL.darker, COL.light,
  0xe4e9ed, 0x1c2127, 0x46525e, 0x333c45,
]);
const METAL_COLORS = new Set([COL.steel, COL.steelDark]);
const CONCRETE_COLORS = new Set([COL.concrete, COL.concreteDark, 0xa3a19a, 0x75746e]);

/** Classify a flat colour into a procedural PBR surface kind. */
function surfaceKind(color) {
  if (PAINT_COLORS.has(color)) return 'paint';
  if (METAL_COLORS.has(color)) return 'metal';
  if (CONCRETE_COLORS.has(color)) return 'concrete';
  if (color === COL.rail) return 'hazard';
  if (color === COL.belt) return 'rubber';
  return null;
}

export function M(color, opts = {}) {
  const key = color + '|' + JSON.stringify(opts);
  if (matCache.has(key)) return matCache.get(key);
  const { roughness = 0.55, metalness = 0.25, smooth = false, ...rest } = opts;
  const hasSurfaceOverride = smooth || rest.map || rest.emissive !== undefined;
  const kind = hasSurfaceOverride ? null : surfaceKind(color);
  const maps = kind === 'paint' ? paintMaps()
    : kind === 'metal' ? metalMaps()
    : kind === 'concrete' ? concreteMaps()
    : kind === 'hazard' ? hazardMaps()
    : kind === 'rubber' ? rubberMaps() : null;

  const params = {
    color: kind === 'hazard' ? 0xffffff : color,
    // With a roughness map the scalar multiplier should stay near 1 so the
    // painted map's own roughness range drives the highlight response.
    roughness: maps ? 1.0 : roughness,
    metalness,
    ...rest,
  };
  if (maps) {
    const ns = kind === 'metal' ? 0.58 : kind === 'rubber' ? 1.25 : kind === 'concrete' ? 1.05 : 0.36;
    params.map = maps.map;
    params.normalMap = maps.normalMap;
    params.roughnessMap = maps.roughnessMap;
    params.normalScale = new THREE.Vector2(ns, ns);
    params.envMapIntensity = rest.envMapIntensity ?? (kind === 'metal' ? 1.25 : 0.95);
  }
  const mat = new THREE.MeshStandardMaterial(params);
  matCache.set(key, mat);
  return mat;
}
function glow(color, intensity = 2.2, base = 0x111111) {
  return M(base, { emissive: color, emissiveIntensity: intensity, roughness: 0.3, metalness: 0.2 });
}

/* ------------------------------------------------------------------ */
/*  Primitive builders                                                 */
/* ------------------------------------------------------------------ */
function addBox(g, w, h, d, mat, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
  // Generous chamfers with extra segments catch specular highlights like real
  // stamped / cast panels, giving structures a high-poly silhouette.
  const radius = Math.min(0.045, Math.min(w, h, d) * 0.22);
  const geo = radius > 0.003
    ? new RoundedBoxGeometry(w, h, d, 3, radius)
    : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addCyl(g, rTop, rBot, h, seg, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const segs = seg <= 6 ? seg : seg <= 8 ? 20 : Math.max(20, Math.round(seg * 1.8));
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addSphere(g, r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 20) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, Math.max(seg, 16), Math.max(12, seg - 4)), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addTorus(g, r, tube, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, radial = 10, tubular = 40) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, Math.max(radial, 8), Math.max(tubular, 27)), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addStrut(g, a, b, r, mat, seg = 10) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va), len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, Math.max(seg, 10)), mat);
  m.position.copy(va).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}

/** Proper toothed gear (extruded profile with bevel) for mechanical detail. */
function addGear(g, radius, thickness, teeth, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const shape = new THREE.Shape();
  const steps = teeth * 4;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const tooth = (i % 4 === 0 || i % 4 === 1) ? 1 : 0.78;
    const r = radius * tooth;
    const px = Math.cos(a) * r, py = Math.sin(a) * r;
    if (i === 0) shape.moveTo(px, py); else shape.lineTo(px, py);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, radius * 0.34, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: true, bevelSegments: 2,
    bevelSize: Math.min(0.018, thickness * 0.25), bevelThickness: 0.015, curveSegments: 6,
  });
  geo.translate(0, 0, -thickness / 2);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}

/** Ring of hex bolts around a horizontal circular flange. */
function addBoltRing(g, radius, count, mat, x, y, z, boltR = 0.045, boltH = 0.06, rx = 0, ry = 0, rz = 0) {
  // Build in a temporary group so arbitrary axis orientation is easy.
  const ring = new THREE.Group();
  ring.position.set(x, y, z); ring.rotation.set(rx, ry, rz);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(boltR, boltR, boltH, 6), mat);
    bolt.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    bolt.castShadow = true; ring.add(bolt);
  }
  g.add(ring);
  return ring;
}

/** Framed louvered vent facing +z. */
function addVent(g, w, h, x, y, z, frameMat, slatMat, slats = 7) {
  addBox(g, w, h, 0.07, frameMat, x, y, z);
  for (let i = 0; i < slats; i++) {
    const sy = y - h * 0.38 + (i / Math.max(1, slats - 1)) * h * 0.76;
    addBox(g, w * 0.8, Math.max(0.025, h / slats * 0.42), 0.05, slatMat, x, sy, z + 0.045, 0, 0.35);
  }
}

/** Side handrail / guard rail following a straight edge. */
function addRailRun(g, a, b, mat, postEvery = 1.1, height = 0.9) {
  const ax = a[0], az = a[1], bx = b[0], bz = b[1], baseY = a[2];
  const len = Math.hypot(bx - ax, bz - az);
  const n = Math.max(1, Math.round(len / postEvery));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const px = ax + (bx - ax) * t, pz = az + (bz - az) * t;
    addStrut(g, [px, baseY, pz], [px, baseY + height, pz], 0.025, mat, 8);
  }
  addStrut(g, [ax, baseY + height, az], [bx, baseY + height, bz], 0.032, mat, 10);
  addStrut(g, [ax, baseY + height * 0.52, az], [bx, baseY + height * 0.52, bz], 0.022, mat, 8);
}

/** Ladder with two rails and rungs. */
function addLadder(g, x, z, yBottom, yTop, mat, width = 0.4, rungs = 8) {
  for (const sx of [-width / 2, width / 2]) {
    addStrut(g, [x + sx, yBottom, z], [x + sx, yTop, z], 0.025, mat, 8);
  }
  for (let i = 1; i < rungs; i++) {
    const y = yBottom + (i / rungs) * (yTop - yBottom);
    addStrut(g, [x - width / 2, y, z], [x + width / 2, y, z], 0.022, mat, 8);
  }
}

/** Flanged pipe run between two points (metallic, with collars). */
function addPipe(g, a, b, r, mat, flangeMat) {
  addStrut(g, a, b, r, mat, 12);
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va), len = dir.length();
  if (len < 0.25) return;
  dir.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  for (const t of [0.12, 0.5, 0.88]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.45, r * 1.45, r * 1.1, 12), flangeMat || mat);
    f.position.copy(va).addScaledVector(dir, len * t);
    f.quaternion.copy(q); f.castShadow = true; g.add(f);
  }
}

// Soft ambient-occlusion blob that grounds every machine on the terrain.
const decalMat = new THREE.MeshBasicMaterial({
  map: contactShadowTexture(), color: 0x000000, transparent: true, opacity: 0.8,
  depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false,
});
function addContactShadow(g, radius, aspect = 1) {
  const geo = new THREE.PlaneGeometry(radius * 2.05, radius * 2.05 * aspect);
  const m = new THREE.Mesh(geo, decalMat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.028;
  m.renderOrder = 1;
  m.userData.isDecal = true;
  m.name = 'contactShadow';
  g.add(m);
  return m;
}

/** Industrial connector port. dir=+1 faces +z (output), dir=-1 faces -z (input). */
function addPort(g, x, y, z, dir, isOutput) {
  const dark = M(COL.darker, { roughness: 0.45, metalness: 0.7 });
  const metal = M(COL.steelDark, { roughness: 0.4, metalness: 0.75 });
  addBox(g, 0.66, 0.54, 0.3, metal, x, y, z - dir * 0.04);
  const col = isOutput ? 0xff8b2c : 0x3fd8ff;
  const ringMat = glow(col, 2.0, 0x121212);
  addTorus(g, 0.19, 0.055, ringMat, x, y, z + dir * 0.12, 0, 0, 0, 7, 16);
  addCyl(g, 0.16, 0.16, 0.16, 12, dark, x, y, z + dir * 0.045, Math.PI / 2);
  // little directional chevron
  const chev = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.13, 4), ringMat);
  chev.position.set(x, y, z + dir * 0.2);
  chev.rotation.x = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
  g.add(chev);
  // hazard corner blocks
  const haz = M(COL.rail, { roughness: 0.6, metalness: 0.2 });
  addBox(g, 0.12, 0.08, 0.12, haz, x - 0.24, y + 0.23, z - dir * 0.12);
  addBox(g, 0.12, 0.08, 0.12, haz, x + 0.24, y + 0.23, z - dir * 0.12);
}

function addHazardStripe(g, w, d, x, y, z) {
  const yel = M(COL.rail, { roughness: 0.6, metalness: 0.2 });
  addBox(g, w, 0.06, d, yel, x, y, z);
}

/* ------------------------------------------------------------------ */
/*  Machine models                                                     */
/* ------------------------------------------------------------------ */
function buildMiner() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.5, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.35, metalness: 0.78 });
  const light = M(COL.light, { roughness: 0.45, metalness: 0.4 });
  // base skid
  addBox(g, 2.5, 0.36, 2.9, dark, 0, 0.34, 0);
  addBox(g, 0.42, 0.46, 3.1, steel, -1.02, 0.26, 0);
  addBox(g, 0.42, 0.46, 3.1, steel, 1.02, 0.26, 0);
  addBox(g, 2.9, 0.16, 0.4, orange, 0, 0.42, 1.38);
  // main housing
  addBox(g, 1.72, 1.32, 1.72, orange, 0, 1.2, -0.42);
  addBox(g, 1.86, 0.2, 1.86, dark, 0, 1.9, -0.42);
  addBox(g, 1.5, 0.14, 0.1, light, 0, 1.52, 0.46);
  addBox(g, 0.08, 0.7, 0.9, M(COL.orangeDark), -0.9, 1.15, -0.35);
  addBox(g, 0.08, 0.7, 0.9, M(COL.orangeDark), 0.9, 1.15, -0.35);
  // vents
  for (let i = 0; i < 4; i++) addBox(g, 0.52, 0.05, 0.06, dark, 0.25, 1.05 + i * 0.14, 0.46);
  // mast + drill
  addBox(g, 0.24, 1.8, 0.24, dark, -0.62, 1.55, 0.72);
  addBox(g, 0.24, 1.8, 0.24, dark, 0.62, 1.55, 0.72);
  addBox(g, 1.6, 0.24, 0.34, steel, 0, 2.42, 0.72);
  addBox(g, 1.2, 0.16, 0.28, orange, 0, 2.6, 0.72);
  const drill = new THREE.Group(); drill.position.set(0, 1.55, 0.92); g.add(drill);
  addCyl(drill, 0.3, 0.42, 0.95, 8, steel, 0, 0.35, 0);
  const bit = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 24), steel);
  bit.position.y = -0.55; bit.rotation.x = Math.PI; bit.castShadow = true; drill.add(bit);
  // helical flutes milled into the bit
  for (let i = 0; i < 5; i++) {
    addTorus(drill, 0.33 - i * 0.058, 0.028, dark, 0, -0.2 - i * 0.145, 0, Math.PI / 2, 0, 0, 8, 28);
  }
  addTorus(drill, 0.46, 0.07, orange, 0, 0.42, 0, Math.PI / 2, 0, 0, 8, 36);
  // drill piston collar
  addCyl(g, 0.62, 0.68, 0.2, 16, dark, 0, 1.16, 0.92, Math.PI / 2, 0, 0);
  addBoltRing(g, 0.5, 10, steel, 0, 1.16, 1.03, 0.035, 0.05, Math.PI / 2, 0, 0);
  // beacon
  const beaconMat = glow(0x62dcff, 2.2, 0x0c1a22);
  addCyl(g, 0.08, 0.1, 0.22, 16, dark, 0.5, 2.12, -0.9);
  const beacon = addSphere(g, 0.095, beaconMat, 0.5, 2.28, -0.9, 1, 1, 1, 16);
  addPort(g, 0, 1.42, 1.6, 1, true);
  addBox(g, 0.72, 0.36, 0.7, dark, 0, 1.25, 1.42, 0, 0.35);
  addHazardStripe(g, 0.62, 0.2, 0, 1.46, 1.33);

  // --- high-poly structural detail -----------------------------------
  // anchor footings and base cross-members
  for (const fx of [-1.02, 1.02]) for (const fz of [-1.35, 1.35]) {
    addCyl(g, 0.3, 0.36, 0.18, 20, dark, fx, 0.13, fz);
    addBoltRing(g, 0.2, 6, steel, fx, 0.235, fz);
  }
  addBox(g, 2.45, 0.12, 0.22, dark, 0, 0.26, -0.95);
  addBox(g, 2.45, 0.12, 0.22, dark, 0, 0.26, 0.95);
  // side service panels, seam ribs and grab rails
  for (const sx of [-1, 1]) {
    addBox(g, 0.05, 0.85, 1.25, orangeDark, sx * 0.89, 1.22, -0.38);
    for (let i = 0; i < 3; i++) addBox(g, 0.05, 0.04, 1.1, steel, sx * 0.925, 0.98 + i * 0.22, -0.38);
    addStrut(g, [sx * 0.96, 1.78, -0.86], [sx * 0.96, 1.78, -0.42], 0.025, steel, 8);
    addStrut(g, [sx * 0.96, 1.78, -0.42], [sx * 0.9, 1.78, -0.42], 0.02, steel, 8);
  }
  addBoltRing(g, 0.36, 8, steel, 0, 1.92, -0.42, 0.042, 0.05);
  // front grille + fasteners on the face plate
  addVent(g, 0.74, 0.5, 0.42, 1.28, 0.455, dark, dark, 6);
  for (const bx of [-0.78, 0.78]) for (const by of [0.66, 1.78]) addCyl(g, 0.045, 0.045, 0.06, 12, steel, bx, by, 0.77, Math.PI / 2);
  // mast cross bracing and hydraulic rams
  addStrut(g, [-0.62, 1.75, 0.72], [0.62, 2.32, 0.72], 0.035, steel, 10);
  addStrut(g, [0.62, 1.75, 0.72], [-0.62, 2.32, 0.72], 0.035, steel, 10);
  addStrut(g, [-0.62, 1.55, 0.52], [-0.62, 2.42, 0.72], 0.032, dark, 10);
  addStrut(g, [0.62, 1.55, 0.52], [0.62, 2.42, 0.72], 0.032, dark, 10);
  for (const sx of [-1, 1]) {
    addCyl(g, 0.09, 0.09, 0.95, 18, steel, sx * 0.42, 1.72, 0.72);
    addCyl(g, 0.13, 0.13, 0.16, 18, dark, sx * 0.42, 2.2, 0.72);
    addCyl(g, 0.13, 0.13, 0.16, 18, dark, sx * 0.42, 1.26, 0.72);
  }
  // hydraulic hoses and top pulley
  addPipe(g, [-0.82, 1.5, 0.3], [-0.82, 2.32, 0.58], 0.028, steel, dark);
  addPipe(g, [0.82, 1.5, 0.3], [0.82, 2.32, 0.58], 0.028, steel, dark);
  addCyl(g, 0.2, 0.2, 0.1, 24, dark, 0, 2.78, 0.72, 0, 0, Math.PI / 2);
  addBoltRing(g, 0.12, 6, steel, 0.06, 2.78, 0.72, 0.022, 0.05, 0, 0, Math.PI / 2);
  addGear(g, 0.34, 0.12, 10, steel, -0.42, 1.22, 0.52, 0, 0, 0);
  // overhead guard rails
  addRailRun(g, [-0.78, -1.18, 1.92], [0.78, -1.18, 1.92], steel, 0.9, 0.62);
  addRailRun(g, [-0.78, 0.22, 1.92], [-0.78, -1.18, 1.92], steel, 0.8, 0.62);
  addRailRun(g, [0.78, 0.22, 1.92], [0.78, -1.18, 1.92], steel, 0.8, 0.62);
  // service ladder, work lamp and antenna whip
  addLadder(g, -0.87, -1.16, 0.4, 1.86, steel, 0.34, 6);
  addCyl(g, 0.1, 0.12, 0.16, 16, dark, -0.55, 2.0, 0.38, Math.PI / 2, 0, 0);
  const workLamp = glow(0xfff0c8, 2.0, 0x2b2a20);
  addSphere(g, 0.08, workLamp, -0.55, 2.0, 0.47, 1, 1, 0.7, 14);
  addStrut(g, [0.72, 2.0, -1.1], [0.72, 2.9, -1.1], 0.012, steel, 8);
  addSphere(g, 0.04, beaconMat, 0.72, 2.92, -1.1, 1, 1, 1, 12);

  g.userData.anim = (dt, working, time) => {
    if (working) { drill.rotation.y += dt * 7; drill.position.y = 1.55 + Math.sin(time * 11) * 0.045; }
    beaconMat.emissiveIntensity = 1.5 + Math.sin(time * (working ? 8 : 2)) * 0.8;
  };
  return g;
}

function buildSmelter() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.5, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.38, metalness: 0.78 });
  const concrete = M(COL.concreteDark, { roughness: 0.9, metalness: 0.05 });
  addBox(g, 2.9, 0.42, 2.9, concrete, 0, 0.21, 0);
  addBox(g, 2.24, 1.95, 2.24, dark, 0, 1.42, 0);
  addBox(g, 0.16, 1.5, 1.8, orange, -1.18, 1.45, 0);
  addBox(g, 0.16, 1.5, 1.8, orange, 1.18, 1.45, 0);
  addBox(g, 2.5, 0.26, 2.5, orangeDark, 0, 2.5, 0);
  addBox(g, 2.6, 0.1, 2.6, steel, 0, 2.32, 0);
  // corner armor
  for (const sx of [-1.1, 1.1]) for (const sz of [-1.1, 1.1]) addBox(g, 0.2, 2.0, 0.2, steel, sx, 1.42, sz);
  // furnace mouth
  addBox(g, 1.42, 0.82, 0.14, M(COL.darker), 0, 1.72, 1.15);
  const heatMat = glow(0xff6a18, 2.8, 0x3a1004);
  addBox(g, 1.12, 0.56, 0.08, heatMat, 0, 1.72, 1.23);
  addBox(g, 0.08, 0.58, 0.1, dark, -0.3, 1.72, 1.26);
  addBox(g, 0.08, 0.58, 0.1, dark, 0.3, 1.72, 1.26);
  addHazardStripe(g, 2.1, 0.14, 0, 2.66, 1.14);
  // chimney
  addCyl(g, 0.42, 0.52, 1.5, 10, dark, -0.58, 3.24, -0.48);
  addTorus(g, 0.44, 0.08, orange, -0.58, 3.98, -0.48, Math.PI / 2, 0, 0, 6, 16);
  addCyl(g, 0.48, 0.48, 0.14, 10, steel, -0.58, 3.45, -0.48);
  // vent stack
  addCyl(g, 0.18, 0.2, 0.9, 8, steel, 0.65, 3.02, -0.45);
  addCyl(g, 0.26, 0.2, 0.18, 8, orange, 0.65, 3.5, -0.45);
  // smoke puffs
  const smoke = [];
  const smokeGeo = new THREE.SphereGeometry(0.36, 16, 12);
  for (let i = 0; i < 5; i++) {
    const sm = new THREE.Mesh(smokeGeo, new THREE.MeshBasicMaterial({ color: 0xdfe5e3, transparent: true, opacity: 0.0, depthWrite: false }));
    sm.position.set(-0.58, 4.1, -0.48); g.add(sm); smoke.push(sm);
  }
  addPort(g, 0, 1.05, 1.6, 1, true);
  addPort(g, 0, 1.05, -1.6, -1, false);
  // side pipe
  addCyl(g, 0.09, 0.09, 1.6, 20, steel, 1.3, 1.8, 0, Math.PI / 2, 0, 0);
  addCyl(g, 0.09, 0.09, 0.55, 20, steel, 1.3, 1.52, 0.55);

  // --- high-poly structural detail -----------------------------------
  // stepped foundation and anchor bolts
  addBox(g, 2.62, 0.14, 2.62, concrete, 0, 0.07, 0);
  for (const sx of [-1.28, 1.28]) for (const sz of [-1.28, 1.28]) {
    addCyl(g, 0.11, 0.13, 0.12, 16, steel, sx, 0.48, sz);
    addBoltRing(g, 0.07, 4, dark, sx, 0.56, sz, 0.02, 0.03);
  }
  // riveted steel bands wrapping the furnace
  for (const y of [0.86, 1.72, 2.14]) {
    addBox(g, 2.42, 0.1, 2.42, steel, 0, y, 0);
    for (const sx of [-1.16, 1.16]) for (const sz of [-0.85, -0.3, 0.3, 0.85]) {
      addCyl(g, 0.035, 0.035, 0.06, 10, dark, sx, y, sz, 0, 0, Math.PI / 2);
    }
  }
  // side heat-exchange radiator banks
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 8; i++) addBox(g, 0.12, 1.15, 0.08, steel, sx * 1.46, 1.45, -0.72 + i * 0.2);
    addBox(g, 0.16, 0.12, 1.78, dark, sx * 1.46, 2.04, 0);
    addBox(g, 0.16, 0.12, 1.78, dark, sx * 1.46, 0.86, 0);
    addPipe(g, [sx * 1.46, 2.04, -0.86], [sx * 1.46, 2.04, 0.86], 0.07, dark, steel);
    addPipe(g, [sx * 1.46, 0.86, -0.86], [sx * 1.46, 0.86, 0.86], 0.07, dark, steel);
    addStrut(g, [sx * 1.46, 0.86, 0.86], [sx * 1.32, 1.55, 1.22], 0.06, steel, 12);
  }
  // furnace mouth frame, fasteners and glowing side sight ports
  for (const bx of [-0.66, 0.66]) for (const by of [1.4, 2.04]) addCyl(g, 0.05, 0.05, 0.07, 12, steel, bx, by, 1.24, Math.PI / 2);
  addBox(g, 1.62, 0.1, 0.12, steel, 0, 2.19, 1.2);
  addBox(g, 1.62, 0.1, 0.12, steel, 0, 1.25, 1.2);
  const portMat = glow(0xff9a3c, 1.8, 0x3a1604);
  for (const sx of [-1, 1]) {
    addCyl(g, 0.16, 0.2, 0.14, 20, dark, sx * 1.22, 1.7, 0.65, 0, 0, Math.PI / 2);
    addCyl(g, 0.1, 0.1, 0.05, 18, portMat, sx * 1.31, 1.7, 0.65, 0, 0, Math.PI / 2);
  }
  // segmented chimney shell, rain cap struts and service ladder
  for (const y of [2.95, 3.35, 3.75, 4.05]) {
    addTorus(g, 0.5 - (y - 2.95) * 0.03, 0.035, steel, -0.58, y, -0.48, Math.PI / 2, 0, 0, 8, 32);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    addStrut(g, [-0.58 + Math.cos(a) * 0.44, 3.95, -0.48 + Math.sin(a) * 0.44], [-0.58 + Math.cos(a) * 0.58, 4.26, -0.48 + Math.sin(a) * 0.58], 0.035, dark, 8);
  }
  addCyl(g, 0.62, 0.16, 0.2, 28, dark, -0.58, 4.32, -0.48);
  addLadder(g, -0.02, -0.48, 2.62, 4.05, steel, 0.26, 6);
  // pressure gauge, roof handrail and vent shroud
  addCyl(g, 0.16, 0.16, 0.08, 20, steel, -0.62, 0.92, 1.15, Math.PI / 2);
  addCyl(g, 0.12, 0.12, 0.03, 20, glow(0xffe6b0, 0.7, 0x2a2a20), -0.62, 0.92, 1.2, Math.PI / 2);
  addRailRun(g, [-1.18, 1.16, 2.66], [1.18, 1.16, 2.66], steel, 0.95, 0.5);
  addCyl(g, 0.3, 0.3, 0.26, 24, dark, 0.65, 3.58, -0.45);
  addTorus(g, 0.3, 0.035, steel, 0.65, 3.72, -0.45, Math.PI / 2, 0, 0, 8, 32);

  g.userData.anim = (dt, working, time) => {
    heatMat.emissiveIntensity = working ? 2.4 + Math.sin(time * 9) * 0.5 : 0.35;
    for (let i = 0; i < smoke.length; i++) {
      let t = ((time * 0.3 + i / smoke.length) % 1);
      const sm = smoke[i];
      sm.position.set(-0.58 + Math.sin(t * 5 + i) * 0.22 + t * 0.5, 4.15 + t * 2.2, -0.48 + Math.cos(t * 4 + i) * 0.15 - t * 0.35);
      sm.scale.setScalar(0.35 + t * 1.3);
      sm.material.opacity = working ? (1 - t) * 0.46 : Math.max(0, sm.material.opacity - dt * 0.5);
    }
  };
  return g;
}

function buildConstructor() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.5, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.36, metalness: 0.8 });
  const darker = M(COL.darker, { roughness: 0.55, metalness: 0.6 });
  const yellow = M(COL.rail, { roughness: 0.6, metalness: 0.2 });
  const screenMat = glow(0x48dcff, 1.6, 0x0b1e27);
  addBox(g, 2.8, 0.36, 2.9, dark, 0, 0.18, 0);
  // pillars
  for (const sx of [-1.08, 1.08]) for (const sz of [-1.15, 1.15]) {
    addBox(g, 0.24, 2.05, 0.24, steel, sx, 1.38, sz);
    addBox(g, 0.28, 0.42, 0.28, orange, sx, 0.62, sz);
  }
  // side walls
  addBox(g, 0.14, 1.34, 1.95, orange, -1.2, 1.28, 0);
  addBox(g, 0.14, 1.34, 1.95, orangeDark, 1.2, 1.28, 0);
  addBox(g, 0.05, 0.8, 1.1, dark, -1.28, 1.32, -0.25);
  for (let i = 0; i < 5; i++) addBox(g, 0.06, 0.07, 0.9, steel, -1.32, 1.02 + i * 0.15, -0.25);
  // control screen on right wall
  addBox(g, 0.06, 0.62, 0.86, M(COL.darker), 1.29, 1.48, -0.15);
  addBox(g, 0.03, 0.4, 0.62, screenMat, 1.33, 1.48, -0.15);
  // gantry top
  addBox(g, 2.72, 0.34, 2.86, dark, 0, 2.54, 0);
  addBox(g, 2.86, 0.16, 3.0, orange, 0, 2.76, 0);
  addBox(g, 1.5, 0.18, 0.26, orangeDark, 0, 2.92, -0.9);
  addBox(g, 0.36, 0.16, 0.5, glow(0x62dcff, 2.0, 0x0f1d22), 0, 2.92, 0.94);
  addHazardStripe(g, 1.9, 0.1, 0, 2.86, 1.43);
  // press head
  const press = new THREE.Group(); press.position.set(0, 1.62, 0.15); g.add(press);
  addCyl(g, 0.16, 0.16, 0.9, 8, steel, 0, 2.08, 0.15);
  addBox(press, 0.72, 0.34, 0.72, orange, 0, 0, 0);
  addBox(press, 0.5, 0.12, 0.5, steel, 0, -0.22, 0);
  addBox(press, 0.86, 0.26, 0.86, dark, 0, -0.36, 0);
  // anvil
  addBox(g, 1.05, 0.28, 0.95, steel, 0, 0.5, 0.15);
  addBox(g, 0.8, 0.2, 0.74, orangeDark, 0, 0.7, 0.15);
  // toothed gears on the front (extruded bevelled profiles)
  const gearA = addGear(g, 0.4, 0.14, 12, steel, -0.62, 1.15, 1.27);
  const gearB = addGear(g, 0.28, 0.12, 9, orange, 0.62, 1.15, 1.27);
  addCyl(g, 0.11, 0.11, 0.12, 16, dark, -0.62, 1.15, 1.32, Math.PI / 2, 0, 0);
  addCyl(g, 0.08, 0.08, 0.12, 16, dark, 0.62, 1.15, 1.32, Math.PI / 2, 0, 0);
  addBoltRing(g, 0.08, 4, dark, -0.62, 1.15, 1.39, 0.022, 0.04, Math.PI / 2);
  // front sill
  addBox(g, 2.2, 0.18, 0.16, yellow, 0, 0.36, 1.3);
  addPort(g, 0, 1.05, 1.62, 1, true);
  addPort(g, 0, 1.05, -1.62, -1, false);

  // --- high-poly structural detail -----------------------------------
  // footing pads, anchor bolts and under-frame cross braces
  for (const sx of [-1.2, 1.2]) for (const sz of [-1.25, 1.25]) {
    addCyl(g, 0.24, 0.3, 0.18, 20, steel, sx, 0.09, sz);
    addBoltRing(g, 0.16, 6, dark, sx, 0.19, sz, 0.03, 0.04);
  }
  addStrut(g, [-1.08, 0.36, -1.15], [1.08, 0.36, 1.15], 0.05, dark, 10);
  addStrut(g, [1.08, 0.36, -1.15], [-1.08, 0.36, 1.15], 0.05, dark, 10);
  // gusset blocks at pillar feet
  for (const sx of [-1.08, 1.08]) for (const sz of [-1.15, 1.15]) {
    addBox(g, 0.34, 0.34, 0.34, dark, sx, 0.5, sz);
    addBoltRing(g, 0.16, 4, steel, sx, 0.69, sz, 0.024, 0.04);
  }
  // overhead gantry I-beam flanges
  for (const sz of [-1.34, 1.34]) addBox(g, 2.72, 0.1, 0.12, steel, 0, 2.78, sz);
  for (const sx of [-1.36, 1.36]) addBox(g, 0.12, 0.1, 2.92, steel, sx, 2.78, 0);
  // diagonal roof truss braces
  for (const sx of [-1.15, 1.15]) {
    addStrut(g, [sx, 2.46, -1.1], [sx, 2.86, 1.1], 0.035, steel, 10);
    addStrut(g, [sx, 2.86, -1.1], [sx, 2.46, 1.1], 0.035, steel, 10);
  }
  // press guide rods and hydraulic feed lines
  for (const sx of [-0.3, 0.3]) {
    addCyl(g, 0.055, 0.055, 1.35, 24, steel, sx, 1.55, 0.38);
    addCyl(g, 0.09, 0.09, 0.14, 20, dark, sx, 2.25, 0.38);
    addCyl(g, 0.09, 0.09, 0.14, 20, dark, sx, 0.85, 0.38);
  }
  addPipe(g, [0.6, 2.66, 0.3], [0.4, 1.98, 0.15], 0.03, steel, dark);
  addPipe(g, [-0.6, 2.66, 0.3], [-0.4, 1.98, 0.15], 0.03, steel, dark);
  addBoltRing(g, 0.3, 8, steel, 0, 2.28, 0.15, 0.04, 0.05);
  // motor housing and cooling fan on rear wall
  addBox(g, 0.95, 0.85, 0.26, dark, 0, 1.35, -1.24);
  for (let i = 0; i < 6; i++) addBox(g, 0.08, 0.7, 0.12, steel, -0.36 + i * 0.145, 1.35, -1.39);
  addTorus(g, 0.24, 0.05, steel, 0, 1.35, -1.4, 0, 0, 0, 10, 32);
  addCyl(g, 0.2, 0.2, 0.06, 24, darker, 0, 1.35, -1.4, Math.PI / 2, 0, 0);
  // control console buttons, lever and cable conduit
  for (let i = 0; i < 4; i++) {
    const glowBtn = i === 0 ? glow(0x6dff92, 1.6, 0x0d1f12) : steel;
    addCyl(g, 0.045, 0.045, 0.05, 12, glowBtn, 1.35, 1.33 + (i > 1 ? 0.1 : 0), -0.4 + (i % 2) * 0.16 + (i > 1 ? 0.08 : 0), 0, 0, Math.PI / 2);
  }
  addStrut(g, [1.34, 1.16, 0.12], [1.55, 1.02, 0.16], 0.025, steel, 10);
  addSphere(g, 0.07, dark, 1.57, 1.0, 0.16, 1, 1, 1, 16);
  addPipe(g, [1.16, 2.2, -1.2], [1.16, 2.2, -0.15], 0.035, dark, steel);
  // top railings, ladder and work lights
  addRailRun(g, [-1.35, -1.4, 2.9], [-1.35, 1.4, 2.9], steel, 1.0, 0.55);
  addRailRun(g, [1.35, -1.4, 2.9], [1.35, 1.4, 2.9], steel, 1.0, 0.55);
  addLadder(g, 1.34, 0.55, 0.4, 2.5, steel, 0.34, 7);
  const lampMat = glow(0xfff1cf, 2.0, 0x2b2a20);
  for (const sx of [-0.85, 0.85]) {
    addCyl(g, 0.12, 0.16, 0.14, 20, dark, sx, 2.44, 0.75, 0.35, 0, 0);
    addSphere(g, 0.1, lampMat, sx, 2.39, 0.81, 1, 0.7, 1, 16);
  }

  g.userData.anim = (dt, working, time) => {
    if (working) {
      press.position.y = 1.62 + Math.sin(time * 6.5) * 0.2;
      gearA.rotation.z += dt * 2.8; gearB.rotation.z -= dt * 4.2;
      screenMat.emissiveIntensity = 1.7 + Math.sin(time * 5) * 0.5;
    } else {
      press.position.y += (1.62 - press.position.y) * Math.min(1, dt * 4);
      screenMat.emissiveIntensity = 0.45;
    }
  };
  return g;
}

function buildAssembler() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.5, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.36, metalness: 0.8 });
  const light = M(COL.light, { roughness: 0.45, metalness: 0.4 });
  const cyanMat = glow(0x48dcff, 1.8, 0x0b1e27);
  addBox(g, 3.7, 0.38, 3.5, dark, 0, 0.19, 0);
  addBox(g, 3.45, 0.12, 3.25, steel, 0, 0.43, 0);
  // side cabinets
  for (const sx of [-1.58, 1.58]) {
    addBox(g, 0.48, 1.5, 2.5, orange, sx, 1.24, 0.05);
    addBox(g, 0.52, 0.22, 2.6, orangeDark, sx, 0.62, 0.05);
    addBox(g, 0.2, 0.85, 1.15, dark, sx * 1.1, 1.35, 0.05);
    for (let i = 0; i < 4; i++) addBox(g, 0.06, 0.08, 0.9, steel, sx * 1.19, 1.0 + i * 0.18, 0.05);
    addBox(g, 0.52, 0.2, 2.6, orangeDark, sx, 2.0, 0.05);
  }
  // rear cabinet
  addBox(g, 2.9, 2.0, 0.42, dark, 0, 1.45, -1.42);
  addBox(g, 2.5, 0.5, 0.14, orange, 0, 2.06, -1.65);
  addBox(g, 1.8, 0.3, 0.12, orangeDark, 0, 0.8, 1.55);
  // pillars
  for (const sx of [-1.2, 1.2]) for (const sz of [-1.25, 1.25]) addBox(g, 0.2, 2.22, 0.2, steel, sx, 1.52, sz);
  // gantry
  addBox(g, 3.5, 0.34, 3.1, steel, 0, 2.72, 0);
  addBox(g, 3.25, 0.16, 2.5, orange, 0, 2.95, 0);
  addBox(g, 2.2, 0.18, 1.5, dark, 0, 3.06, 0);
  addBox(g, 0.7, 0.2, 0.7, light, 0, 3.22, 0);
  addBox(g, 0.48, 0.16, 0.48, cyanMat, 0, 3.35, 0);
  // glowing side strips
  addBox(g, 0.06, 0.08, 2.0, cyanMat, -1.86, 1.6, 0.05);
  addBox(g, 0.06, 0.08, 2.0, cyanMat, 1.86, 1.6, 0.05);
  // assembly table
  addCyl(g, 0.95, 1.05, 0.24, 12, dark, 0, 0.72, 0.12);
  addCyl(g, 0.78, 0.82, 0.1, 12, steel, 0, 0.89, 0.12);
  const core = new THREE.Group(); core.position.set(0, 1.2, 0.12); g.add(core);
  addCyl(core, 0.42, 0.48, 0.38, 8, orange, 0, 0, 0);
  addTorus(core, 0.5, 0.09, steel, 0, 0, 0, Math.PI / 2, 0, 0, 6, 12);
  addTorus(core, 0.28, 0.07, cyanMat, 0, 0.24, 0, Math.PI / 2, 0, 0, 6, 12);
  addBox(core, 0.22, 0.24, 0.22, light, 0, 0.32, 0);
  // robot arms
  const mkArm = (side) => {
    const base = new THREE.Group(); base.position.set(side * 1.05, 1.72, -0.55); g.add(base);
    addSphere(base, 0.26, steel, 0, 0, 0, 1, 1, 1, 10);
    addCyl(base, 0.2, 0.28, 0.36, 8, orange, 0, -0.5, 0);
    const upper = new THREE.Group(); upper.position.y = -0.18; base.add(upper);
    addBox(upper, 0.24, 1.15, 0.3, light, 0, -0.48, 0.1, 0, 0.45);
    addBox(upper, 0.28, 0.3, 0.4, dark, 0, -0.88, 0.44, 0, 0.45);
    const fore = new THREE.Group(); fore.position.set(0, -0.96, 0.55); upper.add(fore);
    addSphere(fore, 0.2, orange, 0, 0, 0, 1, 1, 1, 8);
    addBox(fore, 0.2, 0.86, 0.22, orange, 0, 0, 0.4, 0, Math.PI / 2);
    addBox(fore, 0.34, 0.2, 0.26, dark, 0, 0, 0.88);
    addBox(fore, 0.12, 0.26, 0.12, steel, -0.14, -0.16, 0.96);
    addBox(fore, 0.12, 0.26, 0.12, steel, 0.14, -0.16, 0.96);
    return { base, upper, fore };
  };
  const armL = mkArm(-1), armR = mkArm(1);
  // status beacon
  const beaconMat = glow(0x62dcff, 2.0, 0x0b1e27);
  addCyl(g, 0.06, 0.08, 0.5, 8, dark, -1.35, 3.25, -1.1);
  addSphere(g, 0.12, beaconMat, -1.35, 3.56, -1.1, 1, 1, 1, 8);
  // ports
  addPort(g, -0.85, 1.1, -1.86, -1, false);
  addPort(g, 0.85, 1.1, -1.86, -1, false);
  addPort(g, 0, 1.1, 1.86, 1, true);
  addHazardStripe(g, 1.5, 0.12, 0, 0.45, 1.68);

  // --- high-poly structural detail -----------------------------------
  // anchor footings and bolted base plates
  for (const sx of [-1.6, 1.6]) for (const sz of [-1.44, 1.44]) {
    addCyl(g, 0.26, 0.32, 0.18, 20, steel, sx, 0.09, sz);
    addBoltRing(g, 0.17, 6, dark, sx, 0.19, sz, 0.03, 0.04);
  }
  // platform underframe cross members
  for (const z of [-1.0, 0, 1.0]) addBox(g, 3.5, 0.12, 0.18, dark, 0, 0.3, z);
  for (const x of [-1.15, 0, 1.15]) addBox(g, 0.18, 0.12, 3.3, dark, x, 0.3, 0);
  // cabinet panel ribs, louvers and grab handles
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 5; i++) addBox(g, 0.06, 1.3, 0.09, orangeDark, sx * 1.83, 1.22, -0.9 + i * 0.45);
    for (let i = 0; i < 5; i++) addBox(g, 0.05, 0.06, 0.78, steel, sx * 1.86, 0.86 + i * 0.1, 0.4);
    addStrut(g, [sx * 1.9, 1.55, -1.18], [sx * 1.9, 1.55, -0.92], 0.025, steel, 8);
    addStrut(g, [sx * 1.9, 1.55, -0.92], [sx * 1.83, 1.55, -0.92], 0.02, steel, 8);
    // side light bars with end caps
    addCyl(g, 0.035, 0.035, 0.16, 14, steel, sx * 1.9, 1.6, -0.86, 0, 0, 0);
    addCyl(g, 0.035, 0.035, 0.16, 14, steel, sx * 1.9, 1.6, 0.9, 0, 0, 0);
  }
  // truss bracing under the gantry
  for (const sx of [-1.72, 1.72]) {
    addStrut(g, [sx, 1.85, -1.3], [sx, 2.68, 1.3], 0.035, steel, 10);
    addStrut(g, [sx, 2.68, -1.3], [sx, 1.85, 1.3], 0.035, steel, 10);
  }
  // gantry crane rails, trolley and hoist
  for (const sx of [-1.3, 1.3]) addBox(g, 0.1, 0.1, 2.9, steel, sx, 2.5, 0);
  addBox(g, 2.8, 0.16, 0.22, dark, 0, 2.42, -0.62);
  addBox(g, 0.5, 0.3, 0.44, orangeDark, 0.35, 2.32, -0.62);
  addCyl(g, 0.1, 0.1, 0.12, 20, steel, 0.35, 2.12, -0.62, 0, 0, Math.PI / 2);
  addStrut(g, [0.35, 2.12, -0.62], [0.35, 1.8, -0.62], 0.018, steel, 8);
  addSphere(g, 0.07, steel, 0.35, 1.76, -0.62, 1, 1, 1, 14);
  // toothed carousel ring under the assembly table
  addGear(g, 1.16, 0.1, 28, steel, 0, 0.53, 0.12, Math.PI / 2, 0, 0);
  addCyl(g, 1.04, 1.04, 0.08, 32, dark, 0, 0.58, 0.12);
  // core turbine fins and flange bolts
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    addBox(core, 0.08, 0.28, 0.2, steel, Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5, a);
  }
  addBoltRing(core, 0.34, 8, steel, 0, 0.2, 0, 0.035, 0.05);
  addTorus(core, 0.36, 0.045, orangeDark, 0, -0.17, 0, Math.PI / 2, 0, 0, 8, 32);
  // extra articulation and cabling on both robot arms
  for (const arm of [armL, armR]) {
    addBoltRing(arm.base, 0.2, 6, dark, 0, 0.12, 0, 0.03, 0.04);
    addCyl(arm.base, 0.14, 0.14, 0.12, 20, dark, 0, 0.25, 0);
    addStrut(arm.base, [0.16, -0.05, 0], [0.16, -0.6, 0.3], 0.03, steel, 10);
    addSphere(arm.fore, 0.14, steel, 0, 0, 0.02, 1, 1, 1, 16);
    addCyl(arm.fore, 0.06, 0.06, 0.95, 20, dark, 0, 0, 0.42, Math.PI / 2, 0, 0);
    addBox(arm.fore, 0.1, 0.24, 0.12, orangeDark, -0.18, -0.16, 0.96);
    addBox(arm.fore, 0.1, 0.24, 0.12, orangeDark, 0, -0.16, 0.96);
    addBox(arm.fore, 0.1, 0.24, 0.12, orangeDark, 0.18, -0.16, 0.96);
  }
  // rear service panel with gauges and feed pipes
  addBox(g, 1.6, 0.8, 0.14, dark, -0.35, 1.35, -1.68);
  const gaugeMat = glow(0x62dcff, 1.6, 0x0b1e27);
  for (let i = 0; i < 3; i++) {
    addCyl(g, 0.14, 0.14, 0.06, 20, steel, -0.85 + i * 0.45, 1.48, -1.76, Math.PI / 2);
    addCyl(g, 0.1, 0.1, 0.03, 20, i === 1 ? glow(0x6dff92, 1.6, 0x0d1f12) : gaugeMat, -0.85 + i * 0.45, 1.48, -1.8, Math.PI / 2);
  }
  addPipe(g, [1.05, 1.55, -1.64], [1.45, 2.5, -1.25], 0.045, dark, steel);
  addPipe(g, [-1.05, 1.55, -1.64], [-1.45, 2.5, -1.25], 0.045, dark, steel);
  // top railings, access ladder and work lamps
  addRailRun(g, [-1.7, -1.5, 3.0], [-1.7, 1.5, 3.0], steel, 1.0, 0.55);
  addRailRun(g, [1.7, -1.5, 3.0], [1.7, 1.5, 3.0], steel, 1.0, 0.55);
  addLadder(g, -1.86, 1.18, 0.4, 2.0, steel, 0.32, 7);
  const workMat = glow(0xfff1d0, 1.9, 0x2e2b20);
  for (const sx of [-0.95, 0.95]) {
    addCyl(g, 0.11, 0.14, 0.16, 20, dark, sx, 2.5, 1.4, 0.5, 0, 0);
    addSphere(g, 0.085, workMat, sx, 2.44, 1.46, 1, 0.7, 1, 16);
  }

  g.userData.anim = (dt, working, time) => {
    if (working) {
      core.rotation.y += dt * 2.2;
      core.position.y = 1.2 + Math.sin(time * 5) * 0.06;
      armL.base.rotation.x = -0.12 + Math.sin(time * 3.4) * 0.34;
      armL.base.rotation.z = 0.18 + Math.sin(time * 2.3) * 0.15;
      armR.base.rotation.x = -0.12 + Math.sin(time * 3.4 + 2.2) * 0.34;
      armR.base.rotation.z = -0.18 - Math.sin(time * 2.6 + 1.1) * 0.15;
      armL.fore.rotation.x = 0.2 + Math.sin(time * 4.2) * 0.25;
      armR.fore.rotation.x = 0.2 + Math.sin(time * 4.2 + 1.8) * 0.25;
      beaconMat.emissiveIntensity = 2.0 + Math.sin(time * 7) * 0.9;
    } else {
      armL.base.rotation.x += (-0.35 - armL.base.rotation.x) * Math.min(1, dt * 3);
      armR.base.rotation.x += (-0.35 - armR.base.rotation.x) * Math.min(1, dt * 3);
      beaconMat.emissiveIntensity = 0.5;
    }
  };
  return g;
}

function buildStorage() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.38, metalness: 0.78 });
  const crate = M(0x46525e, { roughness: 0.62, metalness: 0.35 });
  const crateDark = M(0x333c45, { roughness: 0.7, metalness: 0.3 });
  const light = M(COL.light, { roughness: 0.45, metalness: 0.4 });
  addBox(g, 2.55, 0.32, 2.55, dark, 0, 0.16, 0);
  addBox(g, 2.15, 1.65, 2.15, crate, 0, 1.15, 0);
  // corrugation ribs
  for (let i = -2; i <= 2; i++) {
    addBox(g, 0.12, 1.6, 0.08, crateDark, i * 0.38, 1.15, 1.09);
    addBox(g, 0.08, 1.6, 0.12, crateDark, 1.09, 1.15, i * 0.38);
  }
  // orange corner frame
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, 0.2, 1.82, 0.2, orange, sx * 1.05, 1.2, sz * 1.05);
  addBox(g, 2.35, 0.2, 2.35, orange, 0, 2.08, 0);
  addBox(g, 1.75, 0.26, 1.75, steel, 0, 2.3, 0);
  addBox(g, 1.2, 0.12, 1.2, dark, 0, 2.48, 0);
  addHazardStripe(g, 1.5, 0.14, 0, 1.58, 1.14);
  addBox(g, 0.8, 0.5, 0.08, M(COL.light), 0, 1.18, 1.14);
  addBox(g, 0.55, 0.12, 0.09, orange, 0, 1.28, 1.17);
  addBox(g, 0.55, 0.09, 0.09, dark, 0, 1.1, 1.17);
  const led = glow(0x62dcff, 1.6, 0x0b1e27);
  addBox(g, 0.16, 0.1, 0.08, led, 0.86, 2.3, 0.86);
  addPort(g, 0, 1.15, 1.34, 1, true);
  addPort(g, 0, 1.15, -1.34, -1, false);

  // --- high-poly structural detail -----------------------------------
  // corner foot pads, fork pockets and bolts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addCyl(g, 0.22, 0.28, 0.16, 20, steel, sx * 1.06, 0.08, sz * 1.06);
    addBox(g, 0.3, 0.28, 0.3, dark, sx * 1.1, 0.55, sz * 1.1);
    addBox(g, 0.32, 0.08, 0.32, orange, sx * 1.1, 2.16, sz * 1.1);
  }
  for (const sx of [-0.62, 0.62]) {
    addBox(g, 0.62, 0.2, 0.16, dark, sx, 0.14, 1.3);
    addBox(g, 0.62, 0.2, 0.16, dark, sx, 0.14, -1.3);
  }
  // corrugated ribs on all four sides
  for (let i = -2; i <= 2; i++) {
    addBox(g, 0.12, 1.6, 0.08, crateDark, i * 0.38, 1.15, -1.09);
    addBox(g, 0.08, 1.6, 0.12, crateDark, -1.09, 1.15, i * 0.38);
  }
  // door lock rods, hinges and placard
  for (const sx of [-0.72, 0.72]) {
    addCyl(g, 0.035, 0.035, 1.35, 16, steel, sx, 1.2, 1.17);
    addStrut(g, [sx, 1.1, 1.17], [sx + (sx > 0 ? -0.14 : 0.14), 1.1, 1.24], 0.028, steel, 8);
  }
  for (const sy of [0.62, 1.78]) for (const sx of [-1.06, 1.06]) {
    addBox(g, 0.1, 0.24, 0.14, steel, sx, sy, 1.1);
  }
  addBox(g, 0.55, 0.34, 0.05, light, -0.55, 1.88, 1.14);
  for (let i = 0; i < 3; i++) addBox(g, 0.38, 0.035, 0.03, dark, -0.55, 1.96 - i * 0.08, 1.18);
  // side vent, conduit and telemetry box
  addVent(g, 0.8, 0.5, 0, 1.88, -1.14, dark, crateDark, 6);
  addPipe(g, [1.16, 1.78, 0.3], [1.38, 1.25, 0.3], 0.045, steel, dark);
  addBox(g, 0.32, 0.44, 0.18, dark, 1.14, 1.86, 0.5);
  addCyl(g, 0.06, 0.06, 0.06, 16, led, 1.14, 1.92, 0.6, Math.PI / 2);
  // roof ribs, lifting lugs, relief valve and ladder
  for (let i = -2; i <= 2; i++) addBox(g, 0.12, 0.1, 1.72, crateDark, i * 0.36, 2.48, 0);
  for (const sx of [-0.85, 0.85]) for (const sz of [-0.6, 0.6]) {
    addTorus(g, 0.12, 0.035, steel, sx, 2.58, sz, Math.PI / 2, 0, 0, 8, 24);
  }
  addCyl(g, 0.1, 0.12, 0.24, 20, steel, 0, 2.62, 0);
  addCyl(g, 0.16, 0.16, 0.08, 20, dark, 0, 2.76, 0);
  addLadder(g, 0.62, -1.16, 0.36, 1.98, steel, 0.32, 6);

  g.userData.anim = (dt, working, time) => { led.emissiveIntensity = 1.2 + Math.sin(time * 2.4) * 0.6; };
  return g;
}

function buildPole() {
  const g = new THREE.Group();
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.38, metalness: 0.78 });
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const concrete = M(COL.concrete, { roughness: 0.9, metalness: 0.05 });
  const porcelain = M(0xe4e9ed, { roughness: 0.28, metalness: 0.05, smooth: true, envMapIntensity: 1.2 });
  const glowMat = glow(0x62dcff, 2.2, 0x0c1a22);

  // concrete footing with chamfered cap and anchor bolts
  addCyl(g, 0.52, 0.62, 0.28, 28, concrete, 0, 0.14, 0);
  addCyl(g, 0.42, 0.48, 0.12, 28, concrete, 0, 0.34, 0);
  addBox(g, 0.78, 0.08, 0.78, dark, 0, 0.42, 0);
  addBoltRing(g, 0.32, 8, steel, 0, 0.48, 0, 0.04, 0.05);

  // tapered steel mast with welded collars and base gussets
  addCyl(g, 0.075, 0.13, 4.95, 28, steel, 0, 2.88, 0);
  for (const y of [0.95, 1.7, 2.55, 3.4, 4.2]) {
    addTorus(g, 0.14 - (y - 0.95) * 0.012, 0.04, (y === 1.7 || y === 3.4) ? orange : dark, 0, y, 0, Math.PI / 2, 0, 0, 8, 36);
  }
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    addStrut(g, [Math.cos(a) * 0.3, 0.46, Math.sin(a) * 0.3], [Math.cos(a) * 0.09, 0.98, Math.sin(a) * 0.09], 0.028, dark, 8);
  }
  // climbing pegs alternating sides
  for (let i = 0; i < 13; i++) {
    const y = 0.72 + i * 0.3, side = i % 2 ? 1 : -1;
    addStrut(g, [side * 0.07, y, 0], [side * 0.28, y, 0], 0.018, steel, 8);
    addSphere(g, 0.03, steel, side * 0.29, y, 0, 1, 1, 1, 12);
  }

  // lower crossarm with tension braces and ceramic insulators
  addBox(g, 1.9, 0.13, 0.16, dark, 0, 4.86, 0);
  addStrut(g, [-0.86, 4.79, 0], [0, 4.42, 0], 0.035, steel, 10);
  addStrut(g, [0.86, 4.79, 0], [0, 4.42, 0], 0.035, steel, 10);
  addStrut(g, [-0.62, 4.82, 0.05], [0.62, 4.82, -0.05], 0.028, orange, 10);
  for (const sx of [-0.72, 0, 0.72]) {
    addCyl(g, 0.035, 0.035, 0.3, 16, steel, sx, 5.04, 0);
    for (let k = 0; k < 4; k++) {
      addCyl(g, 0.115 - k * 0.012, 0.125 - k * 0.012, 0.05, 24, porcelain, sx, 4.96 + k * 0.075, 0);
    }
    addCyl(g, 0.05, 0.05, 0.12, 16, steel, sx, 5.22, 0);
  }
  // upper crossarm with braced struts, lamp pods and lightning rod
  addBox(g, 1.32, 0.11, 0.14, steel, 0, 5.56, 0);
  addStrut(g, [-0.58, 5.52, 0], [0, 5.26, 0], 0.028, steel, 10);
  addStrut(g, [0.58, 5.52, 0], [0, 5.26, 0], 0.028, steel, 10);
  for (const sx of [-0.52, 0.52]) {
    addCyl(g, 0.14, 0.1, 0.2, 20, dark, sx, 5.62, 0);
    addTorus(g, 0.15, 0.03, steel, sx, 5.53, 0, Math.PI / 2, 0, 0, 8, 32);
    addSphere(g, 0.16, glowMat, sx, 5.76, 0, 1, 0.78, 1, 18);
    addCyl(g, 0.04, 0.06, 0.28, 16, dark, sx, 5.44, 0);
  }
  addCyl(g, 0.028, 0.04, 0.8, 16, steel, 0, 6.12, 0);
  addSphere(g, 0.065, glowMat, 0, 6.54, 0, 1, 1, 1, 16);

  // junction box, conduit runs, meters and warning placard
  addBox(g, 0.42, 0.56, 0.32, dark, 0, 1.96, 0.16);
  addBox(g, 0.32, 0.44, 0.04, steel, 0, 1.96, 0.33);
  addBoltRing(g, 0.17, 4, steel, 0, 1.86, 0.34, 0.025, 0.03, Math.PI / 2);
  addBox(g, 0.26, 0.18, 0.05, glowMat, 0, 2.12, 0.35);
  for (let i = 0; i < 3; i++) addCyl(g, 0.038, 0.038, 0.06, 14, steel, -0.1 + i * 0.1, 1.82, 0.36, Math.PI / 2);
  addPipe(g, [0.16, 2.2, 0.26], [0.11, 2.86, 0.12], 0.032, steel, dark);
  addPipe(g, [-0.16, 2.2, 0.26], [-0.11, 1.5, 0.2], 0.032, dark, steel);
  addBox(g, 0.32, 0.36, 0.04, orange, 0, 2.48, 0.17);
  addBox(g, 0.2, 0.06, 0.028, dark, 0, 2.5, 0.19);
  addBox(g, 0.12, 0.06, 0.028, dark, 0, 2.4, 0.19);

  g.userData.anim = (dt, working, time) => { glowMat.emissiveIntensity = 1.8 + Math.sin(time * 3) * 0.6; };
  return g;
}

const BLOB_RADII = { miner: 1.95, smelter: 2.15, constructor: 2.15, assembler: 2.65, storage: 1.95, pole: 0.85 };

export function buildModel(type) {
  let g;
  switch (type) {
    case 'miner': g = buildMiner(); break;
    case 'smelter': g = buildSmelter(); break;
    case 'constructor': g = buildConstructor(); break;
    case 'assembler': g = buildAssembler(); break;
    case 'storage': g = buildStorage(); break;
    case 'pole': g = buildPole(); break;
    default: g = new THREE.Group();
  }
  if (BLOB_RADII[type]) addContactShadow(g, BLOB_RADII[type]);
  g.userData.type = type;
  return g;
}

export function makeGhost(type) {
  const model = buildModel(type);
  // Strip grounding decals before swapping the ghost material.
  const decals = [];
  model.traverse(o => { if (o.userData.isDecal) decals.push(o); });
  for (const d of decals) d.parent?.remove(d);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x6dffa0, emissive: 0x2bd96a, emissiveIntensity: 0.9,
    transparent: true, opacity: 0.58, depthWrite: false, roughness: 0.35, metalness: 0.1,
  });
  model.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = false; o.receiveShadow = false; o.renderOrder = 6; } });
  model.userData.anim = null;
  model.userData.ghostMat = mat;
  return model;
}
export function setGhostValid(ghost, valid) {
  const m = ghost.userData.ghostMat;
  if (!m) return;
  m.color.setHex(valid ? 0x6dffa0 : 0xff5b4a);
  m.emissive.setHex(valid ? 0x2bd96a : 0xff2b1a);
}

/* ------------------------------------------------------------------ */
/*  The HUB — landing ship and orbital elevator                        */
/* ------------------------------------------------------------------ */
function makeTextSprite(text, sub) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  // panel
  ctx.fillStyle = 'rgba(8,12,16,0.82)';
  const r = 14, x = 8, y = 10, w = 496, h = 108;
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - 26, y); ctx.lineTo(x + w, y + 26); ctx.lineTo(x + w, y + h - r); ctx.lineTo(x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.lineTo(x, y + h - r); ctx.lineTo(x, y + r); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,140,50,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ff8c36'; ctx.fillRect(24, 32, 8, 64);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 62px "Arial Black", Impact, sans-serif'; ctx.textBaseline = 'middle';
  ctx.fillText('HUB', 48, 54);
  ctx.fillStyle = '#ff9a45'; ctx.font = '700 22px Arial, sans-serif';
  ctx.fillText(sub, 50, 96);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, fog: false });
  const sp = new THREE.Sprite(mat); sp.scale.set(5.6, 1.4, 1); sp.renderOrder = 20;
  return sp;
}

export function buildHub() {
  const g = new THREE.Group();
  addContactShadow(g, 6.1);
  const orange = M(COL.orange, { roughness: 0.42, metalness: 0.38 });
  // Large curved hull panels skip the UV paint map so highlights stay clean.
  const hullPaint = M(COL.orange, { roughness: 0.36, metalness: 0.5, smooth: true, envMapIntensity: 1.15 });
  const capsulePaint = M(COL.light, { roughness: 0.3, metalness: 0.55, smooth: true, envMapIntensity: 1.4 });
  const orangeLight = M(COL.orangeHi, { roughness: 0.4, metalness: 0.35 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.5, metalness: 0.35 });
  const dark = M(COL.dark, { roughness: 0.48, metalness: 0.68 });
  const darker = M(COL.darker, { roughness: 0.55, metalness: 0.6 });
  const steel = M(COL.steel, { roughness: 0.36, metalness: 0.8 });
  const light = M(COL.light, { roughness: 0.45, metalness: 0.4 });
  const concrete = M(0xa3a19a, { roughness: 0.92, metalness: 0.02 });
  const concreteDark = M(0x75746e, { roughness: 0.95, metalness: 0.02 });
  const yellow = M(COL.rail, { roughness: 0.6, metalness: 0.2 });
  const glassMat = glow(0x4cdcff, 0.9, 0x08222f);

  // landing platform
  addCyl(g, 5.0, 5.15, 0.24, 48, concreteDark, 0, 0.05, 0);
  addCyl(g, 4.6, 4.7, 0.36, 48, concrete, 0, 0.3, 0);
  addCyl(g, 4.82, 4.86, 0.06, 48, concreteDark, 0, 0.46, 0);
  addTorus(g, 4.42, 0.07, orange, 0, 0.5, 0, Math.PI / 2, 0, 0, 6, 48);
  addTorus(g, 3.6, 0.035, yellow, 0, 0.5, 0, Math.PI / 2, 0, 0, 6, 48);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    addBox(g, 0.55, 0.06, 0.16, i % 2 ? yellow : darker, Math.sin(a) * 4.05, 0.51, Math.cos(a) * 4.05, a);
  }
  // rim lights
  const rimGlow = glow(0xff8a2a, 2.2, 0x2a1304);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    addBox(g, 0.34, 0.12, 0.14, rimGlow, Math.sin(a) * 4.6, 0.54, Math.cos(a) * 4.6, a);
  }
  // central pedestal
  addCyl(g, 2.5, 2.7, 0.42, 8, dark, 0, 0.66, 0);
  addCyl(g, 2.15, 2.35, 0.36, 8, steel, 0, 1.02, 0);
  // lander lower skirt
  addCyl(g, 1.85, 2.05, 0.5, 8, darker, 0, 1.4, 0);
  // hull
  addCyl(g, 1.22, 1.75, 3.5, 10, hullPaint, 0, 3.3, 0);
  addCyl(g, 1.5, 1.73, 0.26, 8, steel, 0, 2.26, 0);
  addTorus(g, 1.54, 0.055, orangeLight, 0, 2.42, 0, Math.PI / 2, 0, 0, 6, 32);
  addCyl(g, 1.33, 1.47, 0.2, 8, orangeDark, 0, 4.92, 0);
  // white command capsule
  addSphere(g, 1.24, capsulePaint, 0, 5.22, 0, 1, 1.05, 1, 24);
  addTorus(g, 0.98, 0.13, glassMat, 0, 5.42, 0, Math.PI / 2, 0, 0, 8, 32);
  addTorus(g, 1.14, 0.05, orange, 0, 5.05, 0, Math.PI / 2, 0, 0, 6, 32);
  // windows
  const winMat = glow(0x52dcff, 1.2, 0x08222f);
  for (const a of [-0.62, 0, 0.62]) {
    const r = 1.56;
    addBox(g, a === 0 ? 0.52 : 0.44, 0.62, 0.1, winMat, Math.sin(a) * r, 3.7, Math.cos(a) * r, a);
    addBox(g, a === 0 ? 0.64 : 0.56, 0.74, 0.06, darker, Math.sin(a) * (r - 0.045), 3.7, Math.cos(a) * (r - 0.045), a);
  }
  // hatch
  addBox(g, 0.84, 1.25, 0.15, darker, 0, 2.0, 1.69);
  addBox(g, 0.62, 1.02, 0.09, orangeDark, 0, 2.0, 1.77);
  addBox(g, 0.1, 0.3, 0.08, yellow, 0.2, 2.0, 1.83);
  // landing legs
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addStrut(g, [sx * 1.25, 1.65, sz * 1.25], [sx * 2.85, 0.58, sz * 2.85], 0.14, dark, 8);
    addStrut(g, [sx * 1.55, 0.72, sz * 1.55], [sx * 2.6, 0.58, sz * 2.6], 0.1, steel, 8);
    addCyl(g, 0.42, 0.5, 0.2, 10, dark, sx * 2.85, 0.58, sz * 2.85);
    addCyl(g, 0.24, 0.3, 0.16, 8, orange, sx * 2.85, 0.72, sz * 2.85);
  }
  // cargo containers
  addBox(g, 1.15, 1.05, 1.65, orange, 2.65, 1.08, 0.35, 0.55);
  addBox(g, 1.17, 0.14, 1.67, dark, 2.65, 1.24, 0.35, 0.55);
  addBox(g, 1.17, 0.14, 1.67, yellow, 2.65, 1.08, 0.35, 0.55);
  addBox(g, 0.95, 0.85, 1.25, steel, -2.6, 1.05, -0.2, -0.45);
  addBox(g, 0.97, 0.12, 1.27, orangeDark, -2.6, 1.25, -0.2, -0.45);
  // antenna mast
  addStrut(g, [-2.15, 0.55, -2.2], [-2.15, 7.2, -2.2], 0.075, dark, 6);
  addBox(g, 1.15, 0.08, 0.08, steel, -2.15, 6.2, -2.2);
  addBox(g, 0.75, 0.08, 0.08, steel, -2.15, 6.65, -2.2);
  const mastBeaconMat = glow(0xff5a36, 2.4, 0x2a0804);
  addSphere(g, 0.16, mastBeaconMat, -2.15, 7.3, -2.2, 1, 1, 1, 10);
  // dish with mount, feed struts and receiver horn
  addStrut(g, [-2.02, 5.26, -2.1], [-1.85, 5.55, -1.95], 0.06, dark, 12);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.72, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.38), steel);
  dish.position.set(-1.85, 5.55, -1.95); dish.rotation.set(1.05, 0.5, -0.4); dish.castShadow = true; dish.receiveShadow = true; g.add(dish);
  addSphere(g, 0.09, dark, -2.02, 5.86, -1.64, 1, 1, 1, 16);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addStrut(g, [-1.85 + Math.cos(a) * 0.36, 5.55 + Math.sin(a) * 0.36, -1.95 + 0.08], [-2.02, 5.86, -1.64], 0.018, steel, 8);
  }
  // roof mast and beacon on capsule
  addCyl(g, 0.05, 0.07, 1.9, 6, dark, 0.25, 7.05, 0.1);
  const topBeaconMat = glow(0xff7a2a, 2.6, 0x2a1004);
  addSphere(g, 0.14, topBeaconMat, 0.25, 8.06, 0.1, 1, 1, 1, 10);
  addTorus(g, 0.35, 0.035, orange, 0.25, 7.7, 0.1, Math.PI / 2, 0, 0, 5, 16);

  // input dock
  addBox(g, 1.75, 0.95, 1.25, dark, 0, 0.92, 3.72);
  addBox(g, 1.9, 0.2, 1.4, orange, 0, 1.44, 3.72);
  addBox(g, 1.0, 0.55, 0.12, darker, 0, 1.05, 4.36);
  addPort(g, 0, 1.38, 4.15, 1, true);
  addHazardStripe(g, 1.25, 0.16, 0, 1.55, 4.32);

  // --- high-poly structural detail -----------------------------------
  // radial paving seams and a bolted perimeter flange on the platform
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    addBox(g, 0.035, 0.02, 1.72, concreteDark, Math.sin(a) * 3.48, 0.492, Math.cos(a) * 3.48, a);
  }
  addBoltRing(g, 4.36, 36, steel, 0, 0.5, 0, 0.055, 0.045);
  addTorus(g, 3.0, 0.035, concreteDark, 0, 0.492, 0, Math.PI / 2, 0, 0, 8, 96);
  // perimeter safety rail with an opening toward the cargo dock (+z)
  {
    const railN = 22, gapHalf = 0.34;
    const pts = [];
    for (let i = 0; i <= railN; i++) {
      const a = gapHalf + (i / railN) * (Math.PI * 2 - gapHalf * 2);
      const x = Math.sin(a) * 4.55, z = Math.cos(a) * 4.55;
      pts.push([x, z]);
      addStrut(g, [x, 0.5, z], [x, 1.05, z], 0.028, steel, 8);
      if (i > 0) {
        const p = pts[i - 1];
        addStrut(g, [p[0], 1.05, p[1]], [x, 1.05, z], 0.032, steel, 10);
        addStrut(g, [p[0], 0.8, p[1]], [x, 0.8, z], 0.02, steel, 8);
      }
    }
  }
  // pedestal buttress ribs and service pipes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    addStrut(g, [Math.sin(a) * 2.52, 0.56, Math.cos(a) * 2.52], [Math.sin(a) * 2.32, 1.22, Math.cos(a) * 2.32], 0.06, dark, 10);
  }
  addTorus(g, 2.42, 0.06, steel, 0, 0.92, 0, Math.PI / 2, 0, 0, 8, 72);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    addCyl(g, 0.085, 0.085, 1.4, 18, steel, Math.sin(a) * 2.0, 1.0, Math.cos(a) * 2.0, 0, 0, 0.35 * Math.cos(a));
  }
  // hull panel seams, rivet bands and equipment bays
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    addBox(g, 0.07, 3.15, 0.09, orangeDark, Math.sin(a) * 1.52, 3.28, Math.cos(a) * 1.52, a, 0, 0);
  }
  for (const [y, r] of [[2.62, 1.6], [3.42, 1.49], [4.3, 1.4]]) {
    addTorus(g, r, 0.04, steel, 0, y, 0, Math.PI / 2, 0, 0, 8, 64);
  }
  for (const a of [1.42, -1.42]) {
    const rx = Math.sin(a) * 1.53, rz = Math.cos(a) * 1.53;
    addBox(g, 0.78, 0.95, 0.14, dark, rx, 3.3, rz, a);
    addBox(g, 0.6, 0.72, 0.06, orangeDark, rx * 1.05, 3.3, rz * 1.05, a);
    addBoltRing(g, 0.34, 4, steel, rx * 1.08, 3.3, rz * 1.08, 0.035, 0.05, Math.PI / 2, a, 0);
  }
  // RCS thruster pods on the cardinal faces of the hull
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const px = Math.sin(a) * 1.66, pz = Math.cos(a) * 1.66;
    addBox(g, 0.46, 0.42, 0.34, dark, px, 2.42, pz, a);
    addCyl(g, 0.13, 0.2, 0.22, 20, steel, px * 1.14, 2.3, pz * 1.14, 0, 0, 0);
    addCyl(g, 0.09, 0.16, 0.06, 20, glow(0x7fe2ff, 1.4, 0x0a1a22), px * 1.19, 2.18, pz * 1.19);
  }
  // command capsule docking ring, RCS blocks and sensor domes
  addTorus(g, 0.48, 0.1, steel, 0, 6.36, 0, Math.PI / 2, 0, 0, 12, 56);
  addTorus(g, 0.7, 0.05, orange, 0, 6.06, 0, Math.PI / 2, 0, 0, 8, 56);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const px = Math.sin(a) * 1.25, pz = Math.cos(a) * 1.25;
    addBox(g, 0.3, 0.26, 0.26, dark, px, 5.02, pz, a);
    addCyl(g, 0.06, 0.11, 0.16, 16, steel, px * 1.14, 5.02, pz * 1.14, 0, 0, 0.6 * Math.sin(a));
  }
  addSphere(g, 0.22, steel, 0.72, 4.88, 0.62, 1, 0.7, 1, 20);
  addSphere(g, 0.18, glassMat, 0.72, 4.88, 0.78, 1, 0.7, 0.5, 18);
  // hydraulic landing leg detail
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addSphere(g, 0.22, dark, sx * 1.25, 1.65, sz * 1.25, 1, 1, 1, 20);
    addStrut(g, [sx * 1.25, 1.82, sz * 1.25], [sx * 2.85, 0.74, sz * 2.85], 0.06, steel, 12);
    addBoltRing(g, 0.31, 8, steel, sx * 2.85, 0.69, sz * 2.85, 0.04, 0.05);
    addBox(g, 0.62, 0.07, 0.24, yellow, sx * 2.65, 0.66, sz * 2.65, Math.atan2(sx, sz));
  }
  // cargo container ribs, second stack crate and tie-downs
  for (let i = 0; i < 5; i++) {
    addBox(g, 1.18, 0.08, 0.07, orangeDark, 2.65, 0.72 + i * 0.2, 1.08, 0.55);
  }
  addBox(g, 0.92, 0.58, 1.15, orangeDark, 2.62, 1.94, 0.34, 0.55);
  addBox(g, 0.96, 0.1, 1.19, steel, 2.62, 2.22, 0.34, 0.55);
  addBox(g, 1.0, 0.2, 1.3, dark, -2.6, 0.56, -0.2, -0.45);
  addBox(g, 0.98, 0.14, 1.28, yellow, -2.6, 1.35, -0.2, -0.45);
  // antenna mast lattice and cross elements
  for (const y of [5.4, 6.2, 6.9]) {
    const w = y < 6 ? 0.42 : 0.3;
    addStrut(g, [-2.15 - w, y, -2.2], [-2.15 + w, y, -2.2], 0.03, steel, 10);
    addStrut(g, [-2.15, y, -2.2 - w], [-2.15, y, -2.2 + w], 0.03, steel, 10);
  }
  addStrut(g, [-2.56, 5.4, -2.2], [-2.15, 6.2, -2.2], 0.022, steel, 8);
  addStrut(g, [-1.74, 5.4, -2.2], [-2.15, 6.2, -2.2], 0.022, steel, 8);
  addStrut(g, [-2.42, 6.2, -2.2], [-2.15, 6.9, -2.2], 0.022, steel, 8);
  addStrut(g, [-1.88, 6.2, -2.2], [-2.15, 6.9, -2.2], 0.022, steel, 8);
  addSphere(g, 0.1, steel, -2.15, 6.0, -2.2, 1, 1, 1, 16);
  // dock roller bed, control pedestal and overhead canopy
  for (let i = 0; i < 7; i++) addCyl(g, 0.11, 0.11, 1.3, 20, steel, 0, 1.56, 3.22 + i * 0.19, 0, 0, Math.PI / 2);
  for (const sx of [-1.06, 1.06]) addBox(g, 0.1, 0.34, 1.5, dark, sx, 1.58, 3.76);
  addBox(g, 0.42, 1.15, 0.36, dark, 1.5, 0.78, 3.9, -0.35);
  addBox(g, 0.3, 0.26, 0.05, glow(0x62dcff, 1.5, 0x0b1e27), 1.58, 1.08, 4.06, -0.35);
  addBoltRing(g, 0.15, 4, steel, 1.5, 1.3, 3.86, 0.025, 0.04);
  for (const sx of [-1.04, 1.04]) {
    addStrut(g, [sx, 1.5, 4.18], [sx, 2.15, 4.18], 0.045, steel, 10);
    addStrut(g, [sx, 2.15, 4.18], [sx * 0.85, 2.28, 3.2], 0.045, steel, 10);
  }
  addBox(g, 2.25, 0.09, 1.15, orangeDark, 0, 2.3, 3.72);
  addBox(g, 2.3, 0.05, 1.2, steel, 0, 2.36, 3.72);
  const dockLamp = glow(0xffb060, 2.0, 0x2a1304);
  addBox(g, 0.55, 0.05, 0.2, dockLamp, 0, 2.25, 3.55);

  // holographic rings + orbital beam
  const holoMat = new THREE.MeshBasicMaterial({ color: 0xff9a45, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const holo1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.028, 10, 128), holoMat);
  holo1.rotation.x = Math.PI / 2; holo1.position.y = 4.45; g.add(holo1);
  const holo2 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.02, 10, 128, Math.PI * 0.72), holoMat.clone());
  holo2.rotation.x = Math.PI / 2; holo2.position.y = 4.7; g.add(holo2);
  const holo3 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 10, 96, Math.PI * 0.5), holoMat.clone());
  holo3.rotation.x = Math.PI / 2; holo3.position.y = 4.2; g.add(holo3);

  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: false,
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0xffb060) }, uStrength: { value: 1.0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      void main(){
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.015, vUv.y);
        float bands = 0.62 + 0.38 * sin(vUv.y * 110.0 - uTime * 5.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831 * 2.0 + uTime * 0.7);
        gl_FragColor = vec4(uColor * (0.8 + edge * 0.5), fade * bands * 0.72 * uStrength);
      }`,
  });
  const beamGeo = new THREE.CylinderGeometry(0.11, 0.11, 110, 32, 1, true);
  const beam = new THREE.Mesh(beamGeo, beamMat); beam.position.set(0.25, 5.2 + 55, 0.1); g.add(beam);
  const beamOuterMat = beamMat.clone(); beamOuterMat.uniforms.uColor.value = new THREE.Color(0xff7a2a); beamOuterMat.uniforms.uStrength.value = 0.35;
  const beamOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 110, 40, 1, true), beamOuterMat);
  beamOuter.position.copy(beam.position); g.add(beamOuter);
  const beamGlowMat = new THREE.MeshBasicMaterial({ color: 0xff8f3a, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
  const beamGlow = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.7, 18, 40, 1, true), beamGlowMat);
  beamGlow.position.set(0.25, 5.2 + 9, 0.1); g.add(beamGlow);

  // world-space label
  const tag = makeTextSprite('HUB', 'ORBITAL ELEVATOR // DELIVERY POINT');
  tag.position.set(0, 9.4, 0); g.add(tag);

  let launch = 0;
  const state = { pulse: 0 };
  g.userData.anim = (dt, working, time) => {
    holo1.rotation.z = time * 0.35; holo2.rotation.z = -time * 0.5; holo3.rotation.z = time * 0.7;
    holoMat.opacity = 0.42 + Math.sin(time * 2.4) * 0.15;
    beamMat.uniforms.uTime.value = time; beamOuterMat.uniforms.uTime.value = time * 0.7;
    beamMat.uniforms.uStrength.value = 1.0 + state.pulse * 3.0 + launch * 4.0;
    beamOuterMat.uniforms.uStrength.value = 0.35 + state.pulse * 1.5 + launch * 2.0;
    mastBeaconMat.emissiveIntensity = 1.6 + Math.sin(time * 3.6) * 1.0;
    topBeaconMat.emissiveIntensity = 2.0 + Math.sin(time * 4.4 + 1) * 0.9;
    state.pulse = Math.max(0, state.pulse - dt * 2.2);
    launch = Math.max(0, launch - dt * 0.25);
    tag.position.y = 9.4 + Math.sin(time * 1.2) * 0.12;
    const s = 1 + state.pulse * 0.04 + launch * 0.08;
    tag.scale.set(5.6 * s, 1.4 * s, 1);
  };
  g.userData.pulse = () => { state.pulse = 1; };
  g.userData.launch = () => { launch = 1; };
  g.userData.state = state;
  g.userData.beam = beam;
  return g;
}

/* ------------------------------------------------------------------ */
/*  Pioneer exo-suit                                                   */
/* ------------------------------------------------------------------ */
export function buildPioneer() {
  const g = new THREE.Group();
  const orange = M(COL.orange, { roughness: 0.5, metalness: 0.25 });
  const orangeDark = M(COL.orangeDark, { roughness: 0.55, metalness: 0.3 });
  const dark = M(0x1c2127, { roughness: 0.6, metalness: 0.45 });
  const pad = M(0xe4e9ed, { roughness: 0.4, metalness: 0.35, smooth: true, envMapIntensity: 1.15 });
  const steel = M(COL.steel, { roughness: 0.35, metalness: 0.8 });
  const visorMat = glow(0x2fd4ff, 1.1, 0x071c27);
  const glowMat = glow(0xff7a1a, 2.2, 0x1d0a02);

  const rig = new THREE.Group(); g.add(rig); // bobbing root
  // hips
  addBox(rig, 0.66, 0.2, 0.42, dark, 0, 0.9, 0);
  addBox(rig, 0.16, 0.22, 0.46, orangeDark, -0.35, 0.9, 0);
  addBox(rig, 0.16, 0.22, 0.46, orangeDark, 0.35, 0.9, 0);
  // legs
  const mkLeg = (side) => {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.22, 0.9, 0); rig.add(pivot);
    addBox(pivot, 0.26, 0.48, 0.3, dark, 0, -0.25, 0);
    addBox(pivot, 0.28, 0.16, 0.34, orange, 0, -0.1, 0.02);
    addBox(pivot, 0.22, 0.44, 0.26, orange, 0, -0.66, 0.02);
    addBox(pivot, 0.24, 0.16, 0.28, pad, 0, -0.45, 0.04);
    addBox(pivot, 0.27, 0.16, 0.44, dark, 0, -0.9, 0.07);
    addBox(pivot, 0.27, 0.1, 0.16, pad, 0, -0.83, 0.18);
    return pivot;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  // torso
  const torso = new THREE.Group(); torso.position.y = 0.98; rig.add(torso);
  addBox(torso, 0.7, 0.62, 0.44, orange, 0, 0.32, 0);
  addBox(torso, 0.76, 0.14, 0.48, dark, 0, 0.03, 0);
  addBox(torso, 0.48, 0.28, 0.08, pad, 0, 0.4, 0.24);
  addBox(torso, 0.34, 0.1, 0.09, orangeDark, 0, 0.28, 0.26);
  addTorus(torso, 0.24, 0.075, dark, 0, 0.64, 0, Math.PI / 2, 0, 0, 6, 14);
  // backpack
  addBox(torso, 0.56, 0.62, 0.26, dark, 0, 0.33, -0.33);
  addBox(torso, 0.48, 0.14, 0.3, steel, 0, 0.66, -0.33);
  addBox(torso, 0.12, 0.3, 0.05, glowMat, -0.16, 0.38, -0.48);
  addBox(torso, 0.12, 0.3, 0.05, glowMat, 0.16, 0.38, -0.48);
  addBox(torso, 0.36, 0.08, 0.05, glowMat, 0, 0.15, -0.48);
  addCyl(torso, 0.025, 0.025, 0.55, 5, steel, 0.25, 0.85, -0.38);
  // shoulder pads
  addBox(torso, 0.26, 0.2, 0.42, pad, -0.49, 0.57, 0);
  addBox(torso, 0.26, 0.2, 0.42, pad, 0.49, 0.57, 0);
  addBox(torso, 0.08, 0.22, 0.34, orange, -0.62, 0.55, 0);
  addBox(torso, 0.08, 0.22, 0.34, orange, 0.62, 0.55, 0);
  // arms
  const mkArm = (side) => {
    const pivot = new THREE.Group(); pivot.position.set(side * 0.5, 0.54, 0); torso.add(pivot);
    addBox(pivot, 0.2, 0.4, 0.24, orange, 0, -0.18, 0);
    addBox(pivot, 0.17, 0.12, 0.26, dark, 0, -0.38, 0);
    addBox(pivot, 0.18, 0.34, 0.22, dark, 0, -0.56, 0.02);
    addBox(pivot, 0.22, 0.14, 0.28, pad, 0, -0.78, 0.04);
    return pivot;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  // head
  const head = new THREE.Group(); head.position.set(0, 0.86, 0); torso.add(head);
  addSphere(head, 0.27, pad, 0, 0, 0, 1, 1.02, 1.02, 16);
  addBox(head, 0.36, 0.15, 0.12, visorMat, 0, 0.02, 0.2);
  addBox(head, 0.4, 0.07, 0.14, dark, 0, 0.11, 0.2);
  addBox(head, 0.12, 0.1, 0.1, orange, 0, -0.12, 0.23);
  addBox(head, 0.06, 0.1, 0.2, orange, 0.25, 0.08, 0);
  addBox(head, 0.06, 0.1, 0.2, orange, -0.25, 0.08, 0);
  // small shoulder lamp
  addSphere(torso, 0.07, glowMat, -0.49, 0.68, 0.1, 1, 1, 1, 8);

  let phase = 0, moveAmt = 0, airAmt = 0;
  g.userData.update = (dt, { moving, speedNorm, grounded, verticalVel, time }) => {
    moveAmt += ((moving && grounded ? 1 : 0) - moveAmt) * Math.min(1, dt * 10);
    airAmt += ((grounded ? 0 : 1) - airAmt) * Math.min(1, dt * 9);
    phase += dt * (5.2 + speedNorm * 5.5) * (moving ? 1 : 0.25);
    const sw = Math.sin(phase) * 0.68 * moveAmt;
    const sw2 = Math.cos(phase) * 0.4 * moveAmt;
    legL.rotation.x = sw + airAmt * 0.35;
    legR.rotation.x = -sw - airAmt * 0.15;
    armL.rotation.x = -sw * 0.75 - airAmt * 0.65;
    armR.rotation.x = sw * 0.75 - airAmt * 0.45;
    armL.rotation.z = 0.08 + airAmt * 0.35;
    armR.rotation.z = -0.08 - airAmt * 0.35;
    rig.position.y = Math.abs(Math.sin(phase)) * 0.045 * moveAmt + Math.sin(time * 1.8) * 0.012 * (1 - moveAmt);
    torso.rotation.x = 0.07 * moveAmt + (verticalVel < -1 ? 0.1 : 0) - (verticalVel > 1 ? 0.06 : 0);
    torso.rotation.y = sw2 * 0.45;
    head.rotation.x = -0.04 * moveAmt;
    visorMat.emissiveIntensity = 0.95 + Math.sin(time * 3.2) * 0.18;
    glowMat.emissiveIntensity = 1.8 + Math.sin(time * 5.1) * 0.5;
  };
  return g;
}

/* ------------------------------------------------------------------ */
/*  Conveyor belt mesh helpers                                         */
/* ------------------------------------------------------------------ */
function makeRibbonGeometry(curve, halfWidth, offset, yOff, segments = 40) {
  const pos = [], nrm = [], uv = [], idx = [];
  const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    side.crossVectors(t, up);
    if (side.lengthSq() < 1e-5) side.set(1, 0, 0); else side.normalize();
    const cx = p.x + side.x * offset, cy = p.y + yOff, cz = p.z + side.z * offset;
    pos.push(cx - side.x * halfWidth, cy, cz - side.z * halfWidth, cx + side.x * halfWidth, cy, cz + side.z * halfWidth);
    nrm.push(0, 1, 0, 0, 1, 0); uv.push(0, u * 8, 1, u * 8);
    if (i < segments) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

const rubber = rubberMaps();
const beltMat = new THREE.MeshStandardMaterial({
  color: 0x2a2e33, map: rubber.map, normalMap: rubber.normalMap, roughnessMap: rubber.roughnessMap,
  roughness: 1.0, metalness: 0.08, normalScale: new THREE.Vector2(1.3, 1.3),
  envMapIntensity: 0.7, side: THREE.DoubleSide,
});
const railPaint = paintMaps();
const railMat = new THREE.MeshStandardMaterial({
  color: COL.rail, map: railPaint.map, normalMap: railPaint.normalMap, roughnessMap: railPaint.roughnessMap,
  roughness: 1.0, metalness: 0.3, normalScale: new THREE.Vector2(0.6, 0.6),
  envMapIntensity: 1.0, side: THREE.DoubleSide,
});
const legMetal = metalMaps();
const legMat = new THREE.MeshStandardMaterial({
  color: 0x525d69, map: legMetal.map, normalMap: legMetal.normalMap, roughnessMap: legMetal.roughnessMap,
  roughness: 1.0, metalness: 0.72, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 1.2,
});

function makeSkirtGeometry(curve, offset, y0, y1, segments) {
  const pos = [], nrm = [], uv = [], idx = [];
  const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    side.crossVectors(t, up);
    if (side.lengthSq() < 1e-5) side.set(1, 0, 0); else side.normalize();
    const cx = p.x + side.x * offset, cz = p.z + side.z * offset;
    pos.push(cx, p.y + y0, cz, cx, p.y + y1, cz);
    const nx = side.x * Math.sign(offset), nz = side.z * Math.sign(offset);
    nrm.push(nx, 0, nz, nx, 0, nz);
    uv.push(u * 8, 0, u * 8, 1);
    if (i < segments) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function buildBeltMeshes(curve, length) {
  const group = new THREE.Group();
  const segs = Math.max(24, Math.min(96, Math.round(length * 6)));
  const bed = new THREE.Mesh(makeRibbonGeometry(curve, 0.44, 0, 0.0, segs), beltMat);
  bed.receiveShadow = true; group.add(bed);
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(makeRibbonGeometry(curve, 0.065, s * 0.5, 0.07, segs), railMat);
    rail.castShadow = false; group.add(rail);
    // vertical steel skirt guarding the belt edge
    const skirt = new THREE.Mesh(makeSkirtGeometry(curve, s * 0.53, -0.07, 0.1, segs), legMat);
    skirt.castShadow = true; skirt.receiveShadow = true; group.add(skirt);
  }
  // idler rollers under the belt give a dense mechanical rhythm
  const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), p = new THREE.Vector3(), t = new THREE.Vector3(), q = new THREE.Quaternion();
  const yAxis = new THREE.Vector3(0, 1, 0);
  const rollerGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.84, 18);
  const nRollers = Math.max(4, Math.round(length / 1.15));
  for (let i = 1; i < nRollers; i++) {
    const u = i / nRollers;
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    side.crossVectors(t, up); if (side.lengthSq() < 1e-5) side.set(1, 0, 0); else side.normalize();
    const roller = new THREE.Mesh(rollerGeo, legMat);
    roller.position.set(p.x, p.y - 0.085, p.z);
    q.setFromUnitVectors(yAxis, side);
    roller.quaternion.copy(q);
    group.add(roller);
  }
  // head and tail pulleys
  for (const u of [0.015, 0.985]) {
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    side.crossVectors(t, up); if (side.lengthSq() < 1e-5) side.set(1, 0, 0); else side.normalize();
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.92, 24), legMat);
    drum.position.set(p.x, p.y - 0.09, p.z);
    drum.quaternion.setFromUnitVectors(yAxis, side);
    drum.castShadow = true; group.add(drum);
  }
  // A-frame belt supports with foot pads and cross bracing
  const nSupports = Math.max(1, Math.floor(length / 3.0));
  for (let i = 1; i <= nSupports; i++) {
    const u = i / (nSupports + 1);
    curve.getPointAt(u, p); curve.getTangentAt(u, t);
    side.crossVectors(t, up); if (side.lengthSq() < 1e-5) side.set(1, 0, 0); else side.normalize();
    const h = Math.max(0.35, p.y + 0.34);
    const gy = p.y - h;
    for (const s of [-1, 1]) {
      const fx = p.x + side.x * s * 0.36, fz = p.z + side.z * s * 0.36;
      addStrut(group, [p.x + side.x * s * 0.18, p.y - 0.06, p.z + side.z * s * 0.18], [fx, gy + 0.03, fz], 0.05, legMat, 12);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.07, 20), legMat);
      pad.position.set(fx, gy + 0.035, fz); pad.castShadow = true; pad.receiveShadow = true; group.add(pad);
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 12), railMat);
      bolt.position.set(fx, gy + 0.075, fz); group.add(bolt);
    }
    const braceY = p.y - h * 0.52;
    addStrut(group, [p.x + side.x * 0.26, braceY, p.z + side.z * 0.26], [p.x - side.x * 0.26, braceY, p.z - side.z * 0.26], 0.035, legMat, 12);
    // cross-beam carrying the idler rollers
    addBox(group, 0.12, 0.1, 0.12, legMat, p.x, p.y - 0.16, p.z, Math.atan2(side.x, side.z));
  }
  return group;
}

/* ------------------------------------------------------------------ */
/*  First-person hand tool (mining drill) view model                   */
/*  Attached to the camera; rendered on top so it never clips terrain. */
/* ------------------------------------------------------------------ */
export function buildHandTool() {
  const g = new THREE.Group();
  g.name = 'hand-tool';
  const mat = (params) => new THREE.MeshStandardMaterial(params);
  const orange = mat({ color: COL.orange, roughness: 0.42, metalness: 0.35 });
  const orangeDark = mat({ color: COL.orangeDark, roughness: 0.5, metalness: 0.4 });
  const dark = mat({ color: 0x1c2127, roughness: 0.55, metalness: 0.5 });
  const steel = mat({ color: 0x9aa7b4, roughness: 0.3, metalness: 0.85 });
  const steelDark = mat({ color: 0x4d5863, roughness: 0.4, metalness: 0.75 });
  const coreMat = mat({ color: 0x0a1820, emissive: 0x36d6ff, emissiveIntensity: 1.2, roughness: 0.3, metalness: 0.2 });
  const tipMat = mat({ color: 0x0a1418, emissive: 0x6fe6ff, emissiveIntensity: 2.0, roughness: 0.25, metalness: 0.1 });

  // main housing
  addBox(g, 0.15, 0.15, 0.4, orange, 0, 0, -0.08);
  addBox(g, 0.16, 0.07, 0.3, dark, 0, -0.065, -0.06);
  addBox(g, 0.12, 0.05, 0.2, orangeDark, 0, 0.085, -0.1);
  addBox(g, 0.05, 0.035, 0.24, coreMat, 0, 0.115, -0.1);
  // rear battery pack + vent slats
  addBox(g, 0.13, 0.13, 0.12, steelDark, 0, 0.0, 0.16);
  addBox(g, 0.1, 0.02, 0.02, orange, 0, 0.045, 0.225);
  addBox(g, 0.1, 0.02, 0.02, orange, 0, 0.0, 0.225);
  // barrel shroud + collars
  addCyl(g, 0.062, 0.072, 0.34, 14, steelDark, 0, 0.0, -0.4, Math.PI / 2, 0, 0);
  for (let i = 0; i < 4; i++) {
    addTorus(g, 0.074, 0.015, i === 0 ? orange : steel, 0, 0, -0.27 - i * 0.085, 0, 0, 0, 8, 22);
  }
  // glowing emitter ring
  addTorus(g, 0.068, 0.016, tipMat, 0, 0, -0.575, 0, 0, 0, 8, 24);
  // spinning drill head
  const bit = new THREE.Group(); bit.position.set(0, 0, -0.585); g.add(bit);
  addCyl(bit, 0.03, 0.058, 0.2, 10, steel, 0, 0, -0.1, Math.PI / 2, 0, 0);
  addCyl(bit, 0.006, 0.03, 0.08, 8, steel, 0, 0, -0.23, Math.PI / 2, 0, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    addBox(bit, 0.022, 0.02, 0.16, steelDark, Math.cos(a) * 0.035, Math.sin(a) * 0.035, -0.1, 0, 0, a);
  }
  addSphere(bit, 0.028, tipMat, 0, 0, -0.275, 1, 1, 1, 12);
  // grip + guard
  const grip = new THREE.Group(); grip.position.set(0, -0.11, 0.02); grip.rotation.x = -0.28; g.add(grip);
  addBox(grip, 0.09, 0.2, 0.11, dark, 0, -0.08, 0);
  addBox(grip, 0.1, 0.035, 0.12, orange, 0, -0.005, 0);
  addBox(grip, 0.07, 0.03, 0.08, steel, 0, -0.185, 0);
  // wrist / forearm cuff so the tool reads as held
  addBox(g, 0.14, 0.13, 0.19, orangeDark, 0.015, -0.15, 0.17, 0, 0.22, 0);
  addBox(g, 0.15, 0.045, 0.2, steel, 0.015, -0.085, 0.17, 0, 0.22, 0);
  addBox(g, 0.155, 0.05, 0.06, dark, 0.015, -0.15, 0.09, 0, 0.22, 0);

  g.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = false; o.receiveShadow = false;
    o.frustumCulled = false;
    o.renderOrder = 1000;
    o.material.depthTest = false;
    o.material.depthWrite = false;
    o.material.toneMapped = true;
  });
  g.renderOrder = 1000;

  let mineAmt = 0, phase = 0;
  g.userData.update = (dt, { mining = false, time = 0, speed = 0 } = {}) => {
    mineAmt += ((mining ? 1 : 0) - mineAmt) * Math.min(1, dt * 14);
    phase += dt * (2 + speed * 9);
    const bobX = Math.cos(phase) * 0.012 * speed;
    const bobY = Math.abs(Math.sin(phase)) * 0.015 * speed + Math.sin(time * 1.6) * 0.006;
    const jx = mineAmt * Math.sin(time * 58) * 0.006;
    const jy = mineAmt * Math.cos(time * 47) * 0.005;
    g.position.set(0.33 + bobX + jx - mineAmt * 0.035, -0.3 + bobY + jy - mineAmt * 0.012, -0.56 + mineAmt * 0.035);
    g.rotation.set(
      -0.05 + Math.sin(time * 1.2) * 0.014 + mineAmt * 0.05 + jy,
      -0.14 + Math.cos(phase * 0.5) * 0.02 * speed + mineAmt * 0.04,
      0.08 + Math.sin(phase) * 0.015 * speed - mineAmt * 0.055 + jx,
    );
    bit.rotation.z += dt * (1.2 + mineAmt * 34);
    tipMat.emissiveIntensity = 1.9 + mineAmt * (2.6 + Math.sin(time * 42) * 0.9);
    coreMat.emissiveIntensity = 1.0 + mineAmt * 2.0;
  };
  g.userData.update(0, { mining: false, time: 0, speed: 0 });
  return g;
}

export function makeBeltCurve(points) {
  return new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
}

export { COL };
