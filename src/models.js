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
  // Slightly chamfered edges catch specular highlights like real stamped panels.
  const radius = Math.min(0.032, Math.min(w, h, d) * 0.2);
  const geo = radius > 0.003
    ? new RoundedBoxGeometry(w, h, d, 2, radius)
    : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addCyl(g, rTop, rBot, h, seg, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const segs = seg <= 6 ? seg : Math.max(12, Math.round(seg * 1.4));
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addSphere(g, r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 12) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4)), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addTorus(g, r, tube, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, radial = 8, tubular = 28) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, radial, tubular), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
}
function addStrut(g, a, b, r, mat, seg = 6) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va), len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, Math.max(seg, 10)), mat);
  m.position.copy(va).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  return m;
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
  const bit = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 8), steel);
  bit.position.y = -0.55; bit.rotation.x = Math.PI; bit.castShadow = true; drill.add(bit);
  addTorus(drill, 0.46, 0.07, orange, 0, 0.42, 0, Math.PI / 2, 0, 0, 6, 18);
  // drill piston collar
  addCyl(g, 0.62, 0.68, 0.2, 10, dark, 0, 1.16, 0.92, Math.PI / 2, 0, 0);
  // beacon
  const beaconMat = glow(0x62dcff, 2.2, 0x0c1a22);
  addCyl(g, 0.08, 0.1, 0.22, 8, dark, 0.5, 2.12, -0.9);
  const beacon = addSphere(g, 0.095, beaconMat, 0.5, 2.28, -0.9, 1, 1, 1, 8);
  addPort(g, 0, 1.42, 1.6, 1, true);
  addBox(g, 0.72, 0.36, 0.7, dark, 0, 1.25, 1.42, 0, 0.35);
  addHazardStripe(g, 0.62, 0.2, 0, 1.46, 1.33);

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
  const smokeGeo = new THREE.SphereGeometry(0.36, 7, 5);
  for (let i = 0; i < 4; i++) {
    const sm = new THREE.Mesh(smokeGeo, new THREE.MeshBasicMaterial({ color: 0xdfe5e3, transparent: true, opacity: 0.0, depthWrite: false }));
    sm.position.set(-0.58, 4.1, -0.48); g.add(sm); smoke.push(sm);
  }
  addPort(g, 0, 1.05, 1.6, 1, true);
  addPort(g, 0, 1.05, -1.6, -1, false);
  // side pipe
  addCyl(g, 0.09, 0.09, 1.6, 6, steel, 1.3, 1.8, 0, Math.PI / 2, 0, 0);
  addCyl(g, 0.09, 0.09, 0.55, 6, steel, 1.3, 1.52, 0.55);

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
  // gears on the front
  const gearGeo = new THREE.TorusGeometry(0.34, 0.11, 5, 8);
  const gearA = new THREE.Mesh(gearGeo, steel); gearA.position.set(-0.62, 1.15, 1.23); gearA.castShadow = true; g.add(gearA);
  const gearB = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.09, 5, 8), orange); gearB.position.set(0.62, 1.15, 1.23); gearB.castShadow = true; g.add(gearB);
  addCyl(g, 0.11, 0.11, 0.12, 8, dark, -0.62, 1.15, 1.24, Math.PI / 2, 0, 0);
  addCyl(g, 0.08, 0.08, 0.12, 8, dark, 0.62, 1.15, 1.24, Math.PI / 2, 0, 0);
  // front sill
  addBox(g, 2.2, 0.18, 0.16, yellow, 0, 0.36, 1.3);
  addPort(g, 0, 1.05, 1.62, 1, true);
  addPort(g, 0, 1.05, -1.62, -1, false);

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

  g.userData.anim = (dt, working, time) => { led.emissiveIntensity = 1.2 + Math.sin(time * 2.4) * 0.6; };
  return g;
}

function buildPole() {
  const g = new THREE.Group();
  const dark = M(COL.dark, { roughness: 0.5, metalness: 0.65 });
  const steel = M(COL.steel, { roughness: 0.38, metalness: 0.78 });
  const orange = M(COL.orange, { roughness: 0.44, metalness: 0.35 });
  const concrete = M(COL.concrete, { roughness: 0.9, metalness: 0.05 });
  addCyl(g, 0.5, 0.62, 0.34, 8, concrete, 0, 0.17, 0);
  addBox(g, 0.86, 0.1, 0.86, dark, 0, 0.39, 0);
  addCyl(g, 0.085, 0.13, 4.8, 8, steel, 0, 2.75, 0);
  addTorus(g, 0.14, 0.055, orange, 0, 1.2, 0, Math.PI / 2, 0, 0, 6, 12);
  addTorus(g, 0.12, 0.05, orange, 0, 2.3, 0, Math.PI / 2, 0, 0, 6, 12);
  addTorus(g, 0.105, 0.045, orange, 0, 3.3, 0, Math.PI / 2, 0, 0, 6, 12);
  addBox(g, 1.75, 0.14, 0.16, dark, 0, 5.05, 0);
  addBox(g, 1.2, 0.12, 0.14, steel, 0, 4.6, 0);
  const glowMat = glow(0x62dcff, 2.2, 0x0c1a22);
  for (const sx of [-0.7, 0, 0.7]) {
    addCyl(g, 0.075, 0.09, 0.28, 6, glowMat, sx, 5.24, 0);
    addSphere(g, 0.095, glowMat, sx, 5.43, 0, 1, 1, 1, 8);
  }
  addBox(g, 0.38, 0.42, 0.26, dark, 0, 2.0, 0.16);
  addBox(g, 0.22, 0.16, 0.06, glowMat, 0, 2.06, 0.3);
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
  addCyl(g, 5.0, 5.15, 0.24, 10, concreteDark, 0, 0.05, 0);
  addCyl(g, 4.6, 4.7, 0.36, 10, concrete, 0, 0.3, 0);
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
  // dish
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.38), steel);
  dish.position.set(-1.85, 5.55, -1.95); dish.rotation.set(1.05, 0.5, -0.4); dish.castShadow = true; g.add(dish);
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

  // holographic rings + orbital beam
  const holoMat = new THREE.MeshBasicMaterial({ color: 0xff9a45, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const holo1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.028, 5, 64), holoMat);
  holo1.rotation.x = Math.PI / 2; holo1.position.y = 4.45; g.add(holo1);
  const holo2 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.02, 5, 64, Math.PI * 0.72), holoMat.clone());
  holo2.rotation.x = Math.PI / 2; holo2.position.y = 4.7; g.add(holo2);
  const holo3 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 5, 48, Math.PI * 0.5), holoMat.clone());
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
  const beamGeo = new THREE.CylinderGeometry(0.11, 0.11, 110, 12, 1, true);
  const beam = new THREE.Mesh(beamGeo, beamMat); beam.position.set(0.25, 5.2 + 55, 0.1); g.add(beam);
  const beamOuterMat = beamMat.clone(); beamOuterMat.uniforms.uColor.value = new THREE.Color(0xff7a2a); beamOuterMat.uniforms.uStrength.value = 0.35;
  const beamOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 110, 16, 1, true), beamOuterMat);
  beamOuter.position.copy(beam.position); g.add(beamOuter);
  const beamGlowMat = new THREE.MeshBasicMaterial({ color: 0xff8f3a, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
  const beamGlow = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.7, 18, 16, 1, true), beamGlowMat);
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

export function buildBeltMeshes(curve, length) {
  const group = new THREE.Group();
  const segs = Math.max(16, Math.min(64, Math.round(length * 4)));
  const bed = new THREE.Mesh(makeRibbonGeometry(curve, 0.44, 0, 0.0, segs), beltMat);
  bed.receiveShadow = true; group.add(bed);
  for (const s of [-1, 1]) {
    const rail = new THREE.Mesh(makeRibbonGeometry(curve, 0.065, s * 0.5, 0.07, segs), railMat);
    rail.castShadow = false; group.add(rail);
  }
  // belt supports
  const p = new THREE.Vector3();
  const nSupports = Math.max(1, Math.floor(length / 3.2));
  for (let i = 1; i <= nSupports; i++) {
    const u = i / (nSupports + 1);
    curve.getPointAt(u, p);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 1, 5), legMat);
    const h = Math.max(0.3, p.y + 0.3);
    post.scale.y = h; post.position.set(p.x, p.y - h * 0.5, p.z);
    group.add(post);
  }
  return group;
}

export function makeBeltCurve(points) {
  return new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
}

export { COL };
