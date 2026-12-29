import * as THREE from 'three';
import {
  SPECS, buildModel, buildHub, buildPioneer, buildHandTool, buildBeltMeshes, makeBeltCurve, makeGhost, setGhostValid, COL,
} from './models.js';
import {
  ITEMS, SMELTER_RECIPES, CONSTRUCTOR_RECIPES, ASSEMBLER_RECIPES, RECIPE_SETS, recipeById,
  activeRecipe, displayRecipe, INPUT_CAP_PER_ITEM, INPUT_CAP_TOTAL, OUTPUT_CAP_TOTAL, STORAGE_CAP, STAGES,
  TOOL_RECIPES, toolRecipeById, toolRecipeForUnlock,
} from './recipes.js';
import { terrainHeight, clamp, lerp } from './world.js';

const SAVE_KEY = 'satisfy-mobile-save-v1';
const BELT_SPEED = 3.4;
const ITEM_SPACING = 0.95;
const HUB_POWER_RANGE = 17;
const POLE_POWER_RANGE = 13;
const BUILD_RANGE = 22;
const HUB_RADIUS = 4.95;
const MINE_RANGE = 6.2;       // how close the pioneer must stand to hand-mine
const MINE_AIM_DOT = 0.4;     // forgiving aim cone (mobile-first)
const MINE_TIME = 2.2;        // seconds per ore with the salvage cutter
const MINE_SPARK_COUNT = 64;

export function totalMap(map) {
  let t = 0;
  for (const k in map) t += map[k] || 0;
  return t;
}
function normAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
function angleLerp(a, b, t) { return a + normAngle(b - a) * t; }
function randomId() { return Math.floor(Math.random() * 1e9); }

/* ------------------------------------------------------------------ */
/*  Shared item meshes + materials                                     */
/* ------------------------------------------------------------------ */
const itemGeo = new THREE.BoxGeometry(0.34, 0.3, 0.34);
const itemGeoSmall = new THREE.BoxGeometry(0.25, 0.24, 0.25);
const itemMatCache = new Map();
function itemMaterial(type) {
  if (!itemMatCache.has(type)) {
    const col = new THREE.Color(ITEMS[type]?.color || '#cccccc');
    const emissive = type === 'smart_plating' ? new THREE.Color(0x1c55ff) : col.clone().multiplyScalar(0.18);
    itemMatCache.set(type, new THREE.MeshStandardMaterial({
      color: col, emissive, emissiveIntensity: type === 'smart_plating' ? 0.9 : 0.35,
      roughness: 0.45, metalness: 0.35,
    }));
  }
  return itemMatCache.get(type);
}

export class Game {
  constructor({ scene, world, camera, domElement }) {
    this.scene = scene;
    this.world = world;
    this.camera = camera;
    this.domElement = domElement;
    this.heightAt = terrainHeight;
    this.ui = null;
    this.audio = null;

    this.mode = 'explore';
    this.started = false;
    this.simTime = 0;
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 300;

    this.state = this.freshState();
    this.player = {
      x: 0.4, z: 11.3, y: terrainHeight(0.4, 11.3), vx: 0, vz: 0, vy: 0,
      grounded: true, facing: Math.PI, moving: false, speed: 0,
    };
    this.cursor = new THREE.Vector3(0.4, 0, 11.3);
    this.ghostRot = 0;
    this.ghost = null;
    this.ghostPlan = null;
    this.linkSource = null;
    this.inspected = null;

    // Build hub (static landmark, not part of saved buildings)
    this.hub = {
      id: 'hub', type: 'hub', x: 0, z: 0, y: terrainHeight(0, 0), rot: 0,
      inputs: {}, output: {}, powered: true, power: 0, status: 'hub', inputsTotal: 0, outputTotal: 0,
    };
    this.hub.group = buildHub();
    this.hub.group.position.set(0, this.hub.y, 0);
    this.hub.group.traverse(o => { o.userData.owner = this.hub; });
    scene.add(this.hub.group);
    this.hub.group.updateMatrixWorld(true);

    // Pioneer
    this.playerModel = buildPioneer();
    // First-person view: the suit model still animates but never blocks the camera.
    this.playerModel.visible = false;
    scene.add(this.playerModel);
    this.playerModel.position.set(this.player.x, this.player.y, this.player.z);
    this.playerModel.rotation.y = this.player.facing;

    // First-person hand tool (attached to the camera; camera must be in the scene graph)
    if (!camera.parent) scene.add(camera);
    this.viewTool = buildHandTool();
    this.viewTool.visible = false;
    camera.add(this.viewTool);

    // Hand-mining state + light-weight mining FX
    this.mine = {
      target: null, progress: 0, active: false, autoUntil: 0, holdStart: 0,
      sparkTimer: 0, hitTimer: 0, pulse: 0, lastYield: 0,
    };
    this.aimNode = null;
    this.mineHeld = false;
    this._tapNode = null;
    this._dir = new THREE.Vector3();
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._v3 = new THREE.Vector3();
    this._beamStart = new THREE.Vector3();
    this._beamDir = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
    {
      const sg = new THREE.BufferGeometry();
      const sp = new Float32Array(MINE_SPARK_COUNT * 3);
      for (let i = 0; i < MINE_SPARK_COUNT; i++) sp[i * 3 + 1] = -999;
      sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
      const sm = new THREE.PointsMaterial({
        color: 0xffd48a, size: 0.17, transparent: true, opacity: 0.95, depthWrite: false,
        blending: THREE.AdditiveBlending, sizeAttenuation: true,
      });
      const pts = new THREE.Points(sg, sm);
      pts.frustumCulled = false; pts.visible = false; scene.add(pts);
      this.mineSparks = {
        points: pts, pos: sp, mat: sm,
        vel: Array.from({ length: MINE_SPARK_COUNT }, () => ({ x: 0, y: 0, z: 0 })),
        life: new Float32Array(MINE_SPARK_COUNT), maxLife: new Float32Array(MINE_SPARK_COUNT), head: 0,
      };
    }
    {
      const bg = new THREE.BufferGeometry();
      bg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const bm = new THREE.MeshBasicMaterial({
        color: 0x8fe9ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      this.mineBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 6), bm);
      this.mineBeam.frustumCulled = false; this.mineBeam.visible = false; this.mineBeam.renderOrder = 4;
      scene.add(this.mineBeam);
    }

    // Power lines + selection ring
    this.powerLines = new THREE.Group();
    this.powerLines.name = 'power-lines';
    scene.add(this.powerLines);
    const ringGeo = new THREE.RingGeometry(0.92, 1.0, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff9a45, transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.selectRing = new THREE.Mesh(ringGeo, ringMat);
    this.selectRing.rotation.x = -Math.PI / 2;
    this.selectRing.visible = false;
    this.selectRing.renderOrder = 3;
    scene.add(this.selectRing);

    // Gentle world-space guide beacon pointing at the next objective target.
    this.guide = new THREE.Group();
    this.guide.visible = false;
    const guideRingMat = new THREE.MeshBasicMaterial({
      color: 0xffa24f, transparent: true, opacity: 0.55, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const guideRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.98, 72), guideRingMat);
    guideRing.rotation.x = -Math.PI / 2;
    guideRing.position.y = 0.1;
    this.guide.add(guideRing);
    const guideOuterMat = new THREE.MeshBasicMaterial({
      color: 0xffa24f, transparent: true, opacity: 0.28, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const guideOuter = new THREE.Mesh(new THREE.RingGeometry(1.16, 1.2, 72), guideOuterMat);
    guideOuter.rotation.x = -Math.PI / 2;
    guideOuter.position.y = 0.1;
    this.guide.add(guideOuter);
    const guideGemMat = new THREE.MeshBasicMaterial({
      color: 0xffc57e, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const guideGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), guideGemMat);
    guideGem.position.y = 3.1;
    this.guide.add(guideGem);
    this.guide.userData = { ring: guideRing, outer: guideOuter, gem: guideGem, ringMat: guideRingMat, outerMat: guideOuterMat, gemMat: guideGemMat };
    this.guide.renderOrder = 2;
    scene.add(this.guide);

    // Ground pad under the placement ghost
    const padMat = new THREE.MeshBasicMaterial({
      color: 0x6dffa0, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.ghostPad = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 48), padMat);
    this.ghostPad.rotation.x = -Math.PI / 2; this.ghostPad.visible = false; this.ghostPad.renderOrder = 3;
    scene.add(this.ghostPad);
    this.padPulse = 0;

    // state flags
    this.dirty = false;
    this.saveTimer = 0;
    this.objTimer = 0;
    this.hudTimer = 0;
    this.victoryTimer = -1;
    this.victoryShown = false;
    this.lastHubToast = -10;
    this.phaseFlash = 0;

    this.loadSave();
    this.recomputePower();
    if (this.started) this.enterExplore(true);
  }

  freshState() {
    const inventory = {};
    for (const k of Object.keys(ITEMS)) inventory[k] = 0;
    Object.assign(inventory, { iron_plate: 16, iron_rod: 12, concrete: 24, wire: 8 });
    return {
      version: 4, stage: 0, freeplay: false, nextId: 1,
      inventory,
      tools: [], crafted: {},
      buildings: [], belts: [], hubDelivered: {},
      stats: { produced: {}, delivered: {}, mined: {}, links: 0, placed: 0, demolished: 0 },
      player: { x: 0.4, z: 11.3, facing: Math.PI },
      tool: 'demolish', recipeSel: { constructor: 'iron_plate', assembler: 'reinforced_plate' },
      ghostRot: 0,
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Persistence                                                        */
  /* ------------------------------------------------------------------ */
  serialize() {
    const s = this.state;
    return {
      version: 4, stage: s.stage, freeplay: s.freeplay, nextId: s.nextId,
      inventory: { ...s.inventory }, hubDelivered: { ...s.hubDelivered },
      tools: [...(s.tools || [])], crafted: { ...(s.crafted || {}) },
      stats: {
        produced: { ...s.stats.produced }, delivered: { ...s.stats.delivered }, mined: { ...(s.stats.mined || {}) },
        links: s.stats.links, placed: s.stats.placed, demolished: s.stats.demolished,
      },
      player: { x: this.player.x, z: this.player.z, facing: this.player.facing },
      tool: s.tool, recipeSel: { ...s.recipeSel }, ghostRot: this.ghostRot,
      buildings: s.buildings.map(b => ({
        id: b.id, type: b.type, x: b.x, z: b.z, rot: b.rot, recipeId: b.recipeId || null, nodeId: b.nodeId || null,
        inputs: { ...b.inputs }, output: { ...b.output }, crafting: !!b.crafting, progress: b.progress || 0,
      })),
      belts: s.belts.map(b => ({ id: b.id, sourceId: b.sourceId, targetId: b.targetId, inputIndex: b.inputIndex || 0 })),
    };
  }

  save() {
    if (!this.started) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.serialize()));
      this.dirty = false;
    } catch (e) { /* storage may be unavailable */ }
  }

  markDirty() {
    this.dirty = true;
    this.saveTimer = 0.8;
  }

  hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
  }

  loadSave() {
    let data = null;
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) data = JSON.parse(raw);
    } catch (e) { data = null; }
    if (!data || (data.version !== 3 && data.version !== 4)) {
      this.applyPlayerFromState();
      return false;
    }
    try {
      const base = this.freshState();
      const inv = { ...base.inventory };
      for (const k of Object.keys(inv)) inv[k] = Number(data.inventory?.[k]) || 0;
      const legacy = data.version === 3;
      const legacyStage = clamp(Number(data.stage) || 0, 0, 7);
      const tools = legacy ? [] : [...new Set((data.tools || []).filter(t => SPECS[t]))];
      const state = {
        ...base, version: 4, stage: legacy ? 0 : clamp(Number(data.stage) || 0, 0, STAGES.length),
        freeplay: !!data.freeplay, nextId: Number(data.nextId) || 1, inventory: inv,
        tools, crafted: legacy ? {} : { ...(data.crafted || {}) },
        hubDelivered: { ...(data.hubDelivered || {}) },
        stats: {
          produced: { ...(data.stats?.produced || {}) }, delivered: { ...(data.stats?.delivered || {}) },
          mined: { ...(data.stats?.mined || {}) },
          links: Number(data.stats?.links) || 0, placed: Number(data.stats?.placed) || 0, demolished: Number(data.stats?.demolished) || 0,
        },
        recipeSel: { ...base.recipeSel, ...(data.recipeSel || {}) },
        tool: data.tool || 'demolish', buildings: [], belts: [],
      };
      this.state = state;
      this.ghostRot = Number(data.ghostRot) || 0;
      for (const n of this.world.nodes) n.occupiedBy = null;
      for (const bd of (data.buildings || [])) {
        if (!SPECS[bd.type] || bd.type === 'hub') continue;
        const b = this.spawnBuilding({
          id: bd.id, type: bd.type, x: bd.x, z: bd.z, rot: bd.rot, recipeId: bd.recipeId, nodeId: bd.nodeId,
          inputs: bd.inputs, output: bd.output, crafting: bd.crafting, progress: bd.progress,
        }, { silent: true });
        if (!b) continue;
        state.nextId = Math.max(state.nextId, (Number(bd.id) || 0) + 1);
      }
      for (const beltData of (data.belts || [])) {
        const src = this.machineById(beltData.sourceId), tgt = this.machineById(beltData.targetId);
        if (!src || !tgt || !SPECS[src.type]?.output || !SPECS[tgt.type]?.inputs?.length) continue;
        this.createBelt(src, tgt, { id: beltData.id, inputIndex: beltData.inputIndex || 0 });
        state.nextId = Math.max(state.nextId, (Number(beltData.id) || 0) + 1);
      }
      if (legacy) this.migrateLegacySave(legacyStage, !!data.freeplay);
      state.player = data.player || base.player;
      this.applyPlayerFromState();
      return true;
    } catch (e) {
      console.warn('Failed to load save, starting fresh.', e);
      this.state = this.freshState();
      this.applyPlayerFromState();
      return false;
    }
  }

  /** Carry an old (7-stage, no-crafting) save into the new tool progression. */
  migrateLegacySave(oldStage, freeplay) {
    const s = this.state;
    const unlock = (t) => { if (!s.tools.includes(t)) s.tools.push(t); };
    const craft = (id) => { s.crafted[id] = true; };
    if (oldStage >= 1 || s.buildings.length) { craft('drill'); craft('miner_rig'); unlock('miner'); }
    if (oldStage >= 2 || s.belts.length) { craft('smelter_kit'); craft('belt_kit'); unlock('smelter'); unlock('conveyor'); }
    if (oldStage >= 3) { craft('constructor_kit'); unlock('constructor'); }
    if (oldStage >= 4) { craft('power_kit'); unlock('pole'); unlock('storage'); }
    if (oldStage >= 5) { craft('assembler_kit'); unlock('assembler'); }
    if (freeplay || oldStage >= 6) {
      for (const r of TOOL_RECIPES) { craft(r.id); for (const t of r.unlocks || []) unlock(t); }
    }
    if (s.freeplay || freeplay) { s.stage = STAGES.length; s.freeplay = true; return; }
    if (oldStage <= 0) { s.stage = s.buildings.length ? 3 : 0; return; }
    const map = { 1: 6, 2: 7, 3: 8, 4: 10, 5: 13, 6: 14 };
    s.stage = map[oldStage] ?? 0;
    let guard = 0;
    while (s.stage < STAGES.length && guard++ < STAGES.length && STAGES[s.stage].progress(s) >= STAGES[s.stage].target) s.stage++;
    if (s.stage >= STAGES.length) s.freeplay = true;
  }

  applyPlayerFromState() {
    const p = this.state.player || { x: 0.4, z: 11.3, facing: Math.PI };
    this.player.x = Number(p.x) || 0; this.player.z = Number(p.z) || 11.3;
    this.player.y = this.heightAt(this.player.x, this.player.z);
    this.player.facing = Number(p.facing) || Math.PI;
    this.player.vx = this.player.vz = this.player.vy = 0;
    this.player.grounded = true;
    this.cursor.set(this.player.x, 0, this.player.z);
    this.playerModel.position.set(this.player.x, this.player.y, this.player.z);
    this.playerModel.rotation.y = this.player.facing;
  }

  start() {
    if (this.started) return;
    this.started = true;
    this.mode = 'explore';
    this.ensureToolState();
    this.recomputePower();
    this.checkObjectives(true);
    this.refreshUi();
    this.save();
  }

  resetGame() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* noop */ }
    window.location.reload();
  }

  /* ------------------------------------------------------------------ */
  /*  Inventory helpers                                                  */
  /* ------------------------------------------------------------------ */
  count(item) { return this.state.inventory[item] || 0; }
  canAfford(cost) { return Object.entries(cost).every(([k, v]) => this.count(k) >= v); }
  pay(cost) { for (const [k, v] of Object.entries(cost)) this.state.inventory[k] = this.count(k) - v; }
  refund(cost, all = true) {
    for (const [k, v] of Object.entries(cost)) {
      const add = all ? v : Math.max(1, Math.floor(v * 0.5));
      this.state.inventory[k] = this.count(k) + add;
    }
  }
  addItems(items) {
    for (const [k, v] of Object.entries(items)) this.state.inventory[k] = this.count(k) + v;
  }
  costText(cost) {
    return Object.entries(cost).map(([k, v]) => `${v} ${ITEMS[k]?.name || k}`).join(', ');
  }

  /* ------------------------------------------------------------------ */
  /*  Device lookup helpers                                              */
  /* ------------------------------------------------------------------ */
  machineById(id) {
    if (id === 'hub') return this.hub;
    return this.state.buildings.find(b => b.id === id) || null;
  }
  specOf(device) { return SPECS[device?.type] || null; }
  forwardOf(device) { return { x: Math.sin(device.rot || 0), z: Math.cos(device.rot || 0) }; }
  portWorld(device, local) {
    const c = Math.cos(device.rot || 0), s = Math.sin(device.rot || 0);
    return new THREE.Vector3(
      device.x + local.x * c + local.z * s,
      device.y + local.y,
      device.z - local.x * s + local.z * c,
    );
  }
  nodeById(id) { return this.world.nodes.find(n => n.id === id) || null; }
  nodeOccupied(node) {
    if (!node) return true;
    return this.state.buildings.some(b => b.type === 'miner' && b.nodeId === node.id);
  }
  /** Nearest free resource node, preferring iron when the line still needs its first iron Miner. */
  starterNode(x, z, maxDist = 26) {
    const inRange = this.world.nodes.filter(n => !this.nodeOccupied(n) && Math.hypot(n.x - x, n.z - z) <= maxDist);
    if (!inRange.length) return null;
    const hasIronMiner = this.state.buildings.some(b => b.type === 'miner' && this.nodeById(b.nodeId)?.type === 'iron_ore');
    const pool = hasIronMiner ? inRange : inRange.filter(n => n.type === 'iron_ore');
    const list = pool.length ? pool : inRange;
    let best = null, bd = Infinity;
    for (const n of list) {
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }
  nearestNode(x, z, maxDist = Infinity, freeOnly = false) {
    let best = null, bd = maxDist * maxDist;
    for (const n of this.world.nodes) {
      if (freeOnly && this.nodeOccupied(n)) continue;
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  /* ------------------------------------------------------------------ */
  /*  Spawning buildings and belts                                       */
  /* ------------------------------------------------------------------ */
  spawnBuilding(data, opts = {}) {
    const spec = SPECS[data.type];
    if (!spec || !spec.grid) return null;
    const b = {
      id: Number(data.id) || this.state.nextId++,
      type: data.type,
      x: Number(data.x) || 0, z: Number(data.z) || 0, rot: Number(data.rot) || 0,
      y: this.heightAt(Number(data.x) || 0, Number(data.z) || 0),
      nodeId: data.nodeId || null,
      recipeId: data.type === 'constructor' ? (data.recipeId || this.state.recipeSel.constructor || 'iron_plate')
        : data.type === 'assembler' ? (data.recipeId || this.state.recipeSel.assembler || 'reinforced_plate')
        : data.type === 'smelter' ? (data.recipeId || null) : null,
      inputs: { ...(data.inputs || {}) }, output: { ...(data.output || {}) },
      crafting: !!data.crafting, progress: Number(data.progress) || 0,
      power: spec.power, powered: false, overloaded: false, working: false, status: 'idle',
      inputsTotal: 0, outputTotal: 0,
    };
    if (b.type === 'miner' && b.nodeId) {
      const node = this.nodeById(b.nodeId);
      if (node) node.occupiedBy = b.id;
    }
    b.group = buildModel(b.type);
    b.group.position.set(b.x, b.y, b.z);
    b.group.rotation.y = b.rot;
    b.group.traverse(o => { o.userData.owner = b; });
    this.scene.add(b.group);
    // Keep world matrices current immediately so the new machine is pickable
    // (and its label projects correctly) before the next rendered frame.
    b.group.updateMatrixWorld(true);
    b.inputsTotal = totalMap(b.inputs); b.outputTotal = totalMap(b.output);
    this.state.buildings.push(b);
    return b;
  }

  computePlacement(device, local, kind) {
    const spec = SPECS[device.type];
    if (kind === 'output') return this.portWorld(device, spec.output);
    return this.portWorld(device, spec.inputs[local] || spec.inputs[0]);
  }

  computeBeltPath(source, target, inputIndex) {
    const sOut = this.computePlacement(source, 0, 'output');
    const tIn = this.computePlacement(target, inputIndex || 0, 'input');
    const dS = this.forwardOf(source), dT = this.forwardOf(target);
    const vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const p0 = sOut.clone();
    const leave = vec(p0.x + dS.x * 0.95, p0.y - 0.12, p0.z + dS.z * 0.95);
    const a = vec(p0.x + dS.x * 2.1, 0, p0.z + dS.z * 2.1);
    a.y = Math.max(p0.y - 0.35, this.heightAt(a.x, a.z) + 0.44);
    const b = vec(tIn.x - dT.x * 2.2, 0, tIn.z - dT.z * 2.2);
    b.y = Math.max(tIn.y - 0.35, this.heightAt(b.x, b.z) + 0.44);
    const enter = vec(tIn.x - dT.x * 0.95, tIn.y - 0.12, tIn.z - dT.z * 0.95);
    const end = tIn.clone();
    const raw = [p0, leave, a];
    const abDist = a.distanceTo(b);
    if (abDist > 0.7) {
      raw.push(a.clone().lerp(b, 0.34), a.clone().lerp(b, 0.67));
    }
    raw.push(b, enter, end);
    const initial = makeBeltCurve(raw);
    const samples = [];
    const N = 34;
    for (let i = 0; i <= N; i++) {
      const p = initial.getPointAt(i / N);
      if (i > 0 && i < N) p.y = Math.max(p.y, this.heightAt(p.x, p.z) + 0.36);
      samples.push(p);
    }
    return makeBeltCurve(samples);
  }

  createBelt(source, target, opts = {}) {
    let inputIndex = opts.inputIndex;
    if (inputIndex == null) {
      const nInputs = SPECS[target.type].inputs.length;
      if (nInputs > 1) {
        const used = new Set(this.state.belts.filter(b => b.targetId === target.id).map(b => b.inputIndex || 0));
        let free = -1;
        for (let i = 0; i < nInputs; i++) if (!used.has(i)) { free = i; break; }
        if (free >= 0) inputIndex = free;
        else {
          // choose the input closest to the source
          let bestD = Infinity; inputIndex = 0;
          for (let i = 0; i < nInputs; i++) {
            const p = this.computePlacement(target, i, 'input');
            const d = (p.x - source.x) ** 2 + (p.z - source.z) ** 2;
            if (d < bestD) { bestD = d; inputIndex = i; }
          }
        }
      } else inputIndex = 0;
    }
    const curve = this.computeBeltPath(source, target, inputIndex);
    const length = Math.max(1.2, curve.getLength());
    const belt = {
      id: opts.id || this.state.nextId++,
      sourceId: source.id, targetId: target.id, inputIndex,
      items: [], curve, length, group: null,
    };
    belt.group = buildBeltMeshes(curve, length);
    belt.group.userData.beltId = belt.id;
    belt.group.traverse(o => { o.userData.beltId = belt.id; });
    this.scene.add(belt.group);
    belt.group.updateMatrixWorld(true);
    this.state.belts.push(belt);
    return belt;
  }

  removeBelt(belt, refund = false) {
    this.scene.remove(belt.group);
    belt.group.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    const idx = this.state.belts.indexOf(belt);
    if (idx >= 0) this.state.belts.splice(idx, 1);
    if (refund) {
      this.refund(SPECS.conveyor.cost, true);
      this.audio?.play('refund');
    }
    this.markDirty();
  }

  removeBuilding(b) {
    if (b.type === 'hub') return false;
    // remove connected belts
    for (const belt of [...this.state.belts]) {
      if (belt.sourceId === b.id || belt.targetId === b.id) this.removeBelt(belt, false);
    }
    if (b.nodeId) {
      const node = this.nodeById(b.nodeId);
      if (node && node.occupiedBy === b.id) node.occupiedBy = null;
    }
    this.scene.remove(b.group);
    b.group.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    const idx = this.state.buildings.indexOf(b);
    if (idx >= 0) this.state.buildings.splice(idx, 1);
    this.refund(SPECS[b.type].cost, true);
    this.state.stats.demolished++;
    if (this.linkSource === b) this.linkSource = null;
    if (this.inspected === b) this.closeInspector();
    this.recomputePower();
    this.markDirty();
    return true;
  }

  /* ------------------------------------------------------------------ */
  /*  Power grid                                                         */
  /* ------------------------------------------------------------------ */
  recomputePower() {
    const hub = this.hub;
    const poles = this.state.buildings.filter(b => b.type === 'pole');
    for (const p of poles) { p.powered = false; p._powerParent = null; }
    const poweredPoles = [];
    // BFS from HUB
    let progress = true, guard = 0;
    while (progress && guard++ < 100) {
      progress = false;
      for (const p of poles) {
        if (p.powered) continue;
        if (Math.hypot(p.x - hub.x, p.z - hub.z) <= HUB_POWER_RANGE - 0.01) {
          p.powered = true; p._powerParent = hub; poweredPoles.push(p); progress = true;
          continue;
        }
        let parent = null, bd = POLE_POWER_RANGE + 0.01;
        for (const q of poweredPoles) {
          const d = Math.hypot(p.x - q.x, p.z - q.z);
          if (d <= bd) { bd = d; parent = q; }
        }
        if (parent) { p.powered = true; p._powerParent = parent; poweredPoles.push(p); progress = true; }
      }
    }
    const sources = [{ id: 'hub', device: hub, x: hub.x, z: hub.z, range: HUB_POWER_RANGE }]
      .concat(poweredPoles.map(p => ({ id: p.id, device: p, x: p.x, z: p.z, range: POLE_POWER_RANGE })));
    let requested = 0;
    const consumers = this.state.buildings.filter(b => b.type !== 'pole' && b.type !== 'storage');
    for (const b of consumers) b._powerSource = null;
    for (const src of sources) src.load = 0;
    // Assign each consumer to its nearest source
    for (const b of consumers) {
      let best = null, bd = Infinity;
      for (const s of sources) {
        const d = Math.hypot(b.x - s.x, b.z - s.z);
        if (d <= s.range && d < bd) { bd = d; best = s; }
      }
      b._powerSource = best;
      if (best) { b.powered = true; b.overloaded = false; requested += b.power; best.load += b.power; }
      else { b.powered = false; b.overloaded = false; }
    }
    const capacity = 120;
    const overloaded = requested > capacity;
    if (overloaded) {
      for (const b of consumers) { b.overloaded = !!b._powerSource; b.powered = false; }
    }
    for (const b of this.state.buildings) {
      if (b.type === 'storage') { b.powered = true; b.overloaded = false; }
    }
    this.power = {
      capacity, requested, draw: overloaded ? 0 : requested, overloaded,
      sources, poweredPoles, consumers,
      connectedCount: consumers.filter(b => b._powerSource).length,
    };
    this.rebuildPowerLines();
  }

  rebuildPowerLines() {
    while (this.powerLines.children.length) {
      const c = this.powerLines.children.pop();
      if (c.geometry) c.geometry.dispose();
    }
    const lineMatPole = new THREE.LineBasicMaterial({ color: 0x6adcff, transparent: true, opacity: 0.65 });
    const lineMatDevice = new THREE.LineBasicMaterial({ color: 0x6adcff, transparent: true, opacity: 0.32 });
    const addLine = (a, b, mat, sag) => {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        pts.push(new THREE.Vector3(
          lerp(a.x, b.x, t), lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * sag, lerp(a.z, b.z, t),
        ));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      this.powerLines.add(line);
    };
    const hubTop = (from) => {
      const dx = from.x - this.hub.x, dz = from.z - this.hub.z;
      const d = Math.hypot(dx, dz) || 1;
      return new THREE.Vector3(this.hub.x + dx / d * 1.8, this.hub.y + 4.9, this.hub.z + dz / d * 1.8);
    };
    for (const p of this.power?.poweredPoles || []) {
      const parent = p._powerParent;
      if (!parent) continue;
      if (parent.type === 'hub') addLine(new THREE.Vector3(p.x, p.y + 5.2, p.z), hubTop(p), lineMatPole, 0.7);
      else addLine(new THREE.Vector3(p.x, p.y + 5.2, p.z), new THREE.Vector3(parent.x, parent.y + 5.2, parent.z), lineMatPole, 0.55);
    }
    for (const b of this.power?.consumers || []) {
      const src = b._powerSource; if (!src) continue;
      const srcTop = src.id === 'hub' ? hubTop(b) : new THREE.Vector3(src.x, src.y + 5.0, src.z);
      const topY = b.type === 'assembler' ? 3.35 : b.type === 'smelter' ? 3.9 : b.type === 'miner' ? 2.45 : 2.45;
      addLine(new THREE.Vector3(b.x, b.y + topY, b.z), srcTop, lineMatDevice, 0.35);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Recipe / machine simulation helpers                                */
  /* ------------------------------------------------------------------ */
  allowFeedTypes(device) {
    if (!device) return [];
    if (device.type === 'smelter') return ['iron_ore', 'copper_ore', 'limestone'];
    if (device.type === 'constructor' || device.type === 'assembler') {
      const r = displayRecipe(device);
      return r ? Object.keys(r.in) : [];
    }
    return [];
  }

  recipeAccepts(device, item) {
    if (!device) return false;
    if (device.type === 'hub' || device.type === 'storage') return true;
    if (device.type === 'smelter') return SMELTER_RECIPES.some(r => item in r.in);
    if (device.type === 'constructor' || device.type === 'assembler') {
      const r = recipeById(device.type, device.recipeId);
      return !!r && (item in r.in);
    }
    return false;
  }

  canAcceptType(device, item) {
    if (!device) return false;
    if (device.type === 'hub' || device.type === 'storage') return true;
    if (!this.recipeAccepts(device, item)) return false;
    if ((device.inputs[item] || 0) >= INPUT_CAP_PER_ITEM) return false;
    if (totalMap(device.inputs) >= INPUT_CAP_TOTAL) return false;
    return true;
  }

  acceptItem(device, item) {
    if (!device) return false;
    if (device.type === 'hub') {
      this.state.hubDelivered[item] = (this.state.hubDelivered[item] || 0) + 1;
      this.state.stats.delivered[item] = (this.state.stats.delivered[item] || 0) + 1;
      this.onHubDelivery(item);
      return true;
    }
    if (device.type === 'storage') {
      if (totalMap(device.output) >= STORAGE_CAP) return false;
      device.output[item] = (device.output[item] || 0) + 1;
      device.outputTotal = totalMap(device.output);
      return true;
    }
    if (!this.canAcceptType(device, item)) return false;
    device.inputs[item] = (device.inputs[item] || 0) + 1;
    device.inputsTotal = totalMap(device.inputs);
    return true;
  }

  outputTypesFor(device) {
    if (device.type === 'hub' || device.type === 'pole') return [];
    if (device.type === 'storage') {
      const keys = Object.keys(device.output).filter(k => device.output[k] > 0);
      return keys.length ? keys : Object.keys(ITEMS);
    }
    if (device.type === 'miner') {
      const node = this.nodeById(device.nodeId);
      return node ? [node.type] : [];
    }
    if (device.type === 'smelter') return SMELTER_RECIPES.map(r => Object.keys(r.out)[0]);
    const r = recipeById(device.type, device.recipeId);
    return r ? Object.keys(r.out) : [];
  }

  hasInputs(recipe, b) {
    return Object.entries(recipe.in).every(([k, v]) => (b.inputs[k] || 0) >= v);
  }
  outputRoom(recipe, b) {
    let add = 0;
    for (const v of Object.values(recipe.out)) add += v;
    return totalMap(b.output) + add <= OUTPUT_CAP_TOTAL;
  }

  updateMachine(b, dt, time) {
    if (b.type === 'pole') {
      b.working = false;
      b.status = b.powered ? 'online' : 'no_power';
      return;
    }
    if (b.type === 'storage') {
      b.working = false; b.status = 'storage'; b.powered = true;
      return;
    }
    if (!b.powered) {
      b.working = false;
      b.status = b.overloaded ? 'low_power' : 'no_power';
      return;
    }
    const type = b.type;
    if (type === 'miner') {
      const node = this.nodeById(b.nodeId);
      if (outputTotalOf(b) >= OUTPUT_CAP_TOTAL) {
        b.working = false; b.status = 'output_full'; return;
      }
      b.working = true; b.status = 'working';
      b.progress += dt;
      tickMiner(b, node, this);
      return;
    }
    // Start a cycle if we aren't crafting
    if (!b.crafting) {
      let startRec = null;
      if (type === 'smelter') {
        for (const r of SMELTER_RECIPES) {
          if (this.hasInputs(r, b) && this.outputRoom(r, b)) { startRec = r; break; }
        }
      } else {
        const r = recipeById(type, b.recipeId);
        if (r && this.hasInputs(r, b) && this.outputRoom(r, b)) startRec = r;
      }
      if (startRec) {
        for (const [k, v] of Object.entries(startRec.in)) b.inputs[k] -= v;
        b.inputsTotal = totalMap(b.inputs);
        b.crafting = true; b.recipeId = startRec.id; b.progress = 0;
      } else {
        b.working = false;
        if (totalMap(b.inputs) === 0) b.status = 'no_input';
        else if (type === 'smelter') b.status = 'wrong_input';
        else {
          const r = recipeById(type, b.recipeId);
          if (r && !this.hasInputs(r, b)) b.status = 'wrong_input';
          else if (r && !this.outputRoom(r, b)) b.status = 'output_full';
          else b.status = 'blocked';
        }
        return;
      }
    }
    const rec = recipeById(type, b.recipeId) || (type === 'smelter' ? SMELTER_RECIPES[0] : null);
    if (!rec) { b.crafting = false; b.working = false; b.status = 'idle'; return; }
    b.working = true; b.status = 'working';
    if (b.progress < rec.time) b.progress = Math.min(rec.time, b.progress + dt);
    if (b.progress >= rec.time) {
      if (!this.outputRoom(rec, b)) {
        b.working = false; b.status = 'output_full'; return;
      }
      for (const [item, count] of Object.entries(rec.out)) {
        b.output[item] = (b.output[item] || 0) + count;
        this.state.stats.produced[item] = (this.state.stats.produced[item] || 0) + count;
        this.onProduced(b, item, count);
      }
      b.outputTotal = totalMap(b.output);
      b.crafting = false; b.progress = 0;
      if (type === 'smelter') b.recipeId = null;
    }
  }

  pushOutputs() {
    for (const b of this.state.buildings) {
      if (!b.powered && b.type !== 'storage') continue;
      if (b.type === 'pole') continue;
      const outgoing = this.state.belts.filter(belt => belt.sourceId === b.id);
      if (!outgoing.length) continue;
      for (const belt of outgoing) {
        if (!beltHasSpace(belt)) continue;
        const target = this.machineById(belt.targetId);
        if (!target) continue;
        const keys = Object.keys(b.output);
        let picked = null;
        for (const item of keys) {
          if ((b.output[item] || 0) <= 0) continue;
          if (this.acceptCandidate(target, item)) { picked = item; break; }
        }
        if (picked) {
          b.output[picked]--;
          if (b.type === 'storage') b.outputTotal = totalMap(b.output);
          this.addBeltItem(belt, picked);
        }
      }
    }
  }

  /** Same checks as acceptItem but without side effects; used before putting an item on a belt. */
  acceptCandidate(device, item) {
    if (!device) return false;
    if (device.type === 'hub') return true;
    if (device.type === 'storage') return totalMap(device.output) < STORAGE_CAP;
    return this.canAcceptType(device, item);
  }

  addBeltItem(belt, item) {
    const mesh = new THREE.Mesh(itemGeo, itemMaterial(item));
    mesh.castShadow = false;
    mesh.userData.beltId = belt.id;
    belt.group.add(mesh);
    const entry = { item, dist: 0, mesh, spin: Math.random() * 6 };
    belt.items.push(entry);
    this.positionBeltItem(belt, entry, 0);
  }

  positionBeltItem(belt, entry, dt) {
    const t = clamp(entry.dist / belt.length, 0, 1);
    const p = belt.curve.getPointAt(t);
    entry.mesh.position.set(p.x, p.y + 0.17, p.z);
    entry.mesh.rotation.y += dt * 0.9 + 0;
    entry.mesh.rotation.x = 0.15;
  }

  updateBelts(dt) {
    for (const belt of this.state.belts) {
      const target = this.machineById(belt.targetId);
      if (!target) continue;
      if (belt.items.length > 1) belt.items.sort((a, b) => b.dist - a.dist);
      const keep = [];
      let ahead = Infinity;
      for (const it of belt.items) {
        let d = it.dist + BELT_SPEED * dt;
        if (d >= belt.length - 0.001) {
          if (this.acceptItem(target, it.item)) {
            belt.group.remove(it.mesh);
            continue;
          }
          d = belt.length;
        }
        const limit = ahead - ITEM_SPACING;
        if (d > limit) d = limit;
        if (d < 0) d = 0;
        it.dist = d;
        ahead = d;
        keep.push(it);
        this.positionBeltItem(belt, it, dt);
      }
      belt.items = keep;
    }
  }
}

function tickMiner(b, node, game) {
  if (!node) { b.working = false; b.status = 'wrong_input'; return; }
  if (b.progress >= 1.9) {
    if (totalMap(b.output) >= OUTPUT_CAP_TOTAL) { b.working = false; b.status = 'output_full'; return; }
    b.output[node.type] = (b.output[node.type] || 0) + 1;
    b.outputTotal = totalMap(b.output);
    game.state.stats.produced[node.type] = (game.state.stats.produced[node.type] || 0) + 1;
    game.onProduced(b, node.type, 1);
    b.progress = 0;
  }
}
function outputTotalOf(b) { let t = 0; for (const k in b.output) t += b.output[k] || 0; return t; }
function beltHasSpace(belt) {
  if (!belt.items.length) return true;
  let min = Infinity;
  for (const it of belt.items) if (it.dist < min) min = it.dist;
  return min >= ITEM_SPACING;
}

/* ================================================================== */
/*  Build mode, linking, interaction, objectives, frame update         */
/* ================================================================== */
Object.assign(Game.prototype, {
  /* ---- Tool progression / HUB fabricator ---------------------------- */
  hasDrill() { return !!this.state.crafted?.drill; },
  placementToolOrder() { return ['miner', 'smelter', 'constructor', 'assembler', 'storage', 'pole']; },
  isToolUnlocked(tool) {
    if (tool === 'demolish') return true;
    if (!SPECS[tool]) return false;
    if (tool === 'conveyor') return !!(this.state.crafted?.belt_kit || this.state.tools?.includes('conveyor'));
    return !!(this.state.tools?.includes(tool) || toolRecipeForUnlock(tool) && this.state.crafted?.[toolRecipeForUnlock(tool).id]);
  },
  firstPlacementTool() {
    return this.placementToolOrder().find(t => this.isToolUnlocked(t)) || null;
  },
  hasUnlockedPlacement() { return !!this.firstPlacementTool(); },

  ensureToolState() {
    if (!Array.isArray(this.state.tools)) this.state.tools = [];
    if (!this.state.crafted) this.state.crafted = {};
    // Keep the unlock list consistent with crafted kits (also repairs partial saves).
    for (const r of TOOL_RECIPES) {
      if (!this.state.crafted[r.id]) continue;
      for (const t of r.unlocks || []) if (!this.state.tools.includes(t)) this.state.tools.push(t);
    }
    if (!this.state.recipeSel) this.state.recipeSel = {};
    for (const t of ['constructor', 'assembler']) {
      const r = recipeById(t, this.state.recipeSel[t]);
      if (!r) this.state.recipeSel[t] = RECIPE_SETS[t][0].id;
    }
    if (!this.isToolUnlocked(this.state.tool)) {
      this.state.tool = this.firstPlacementTool() || (this.isToolUnlocked('conveyor') ? 'conveyor' : 'demolish');
    }
  },

  craftTool(id) {
    const rec = toolRecipeById(id);
    if (!rec) return false;
    this.ensureToolState();
    if (this.state.crafted[id]) {
      this.ui?.toast('ALREADY FABRICATED', `${rec.name} is already online.`, 'info', 1700);
      return false;
    }
    if (!this.canAfford(rec.cost)) {
      this.audio?.play('error');
      this.ui?.toast('NOT ENOUGH MATERIALS', `Need ${this.costText(rec.cost)}.`, 'warn', 2400);
      return false;
    }
    this.pay(rec.cost);
    this.state.crafted[id] = true;
    const unlocked = [];
    for (const t of rec.unlocks || []) {
      if (!this.state.tools.includes(t)) this.state.tools.push(t);
      unlocked.push(SPECS[t]?.name || t);
    }
    if (this.state.tool === 'demolish' || !this.isToolUnlocked(this.state.tool)) {
      this.state.tool = this.firstPlacementTool() || (this.isToolUnlocked('conveyor') ? 'conveyor' : 'demolish');
    }
    this.hub.group.userData.pulse?.();
    this.audio?.play('craft');
    this.ui?.toast(
      `FABRICATED · ${rec.name}`,
      unlocked.length ? `Unlocked: ${unlocked.join(', ')}` : rec.desc,
      'success', 3200,
    );
    this.checkObjectives();
    this.refreshUi();
    this.markDirty();
    return true;
  },

  /* ---- Hand mining -------------------------------------------------- */
  miningDuration(node) {
    const purity = node?.purity === 'Pure' ? 0.86 : node?.purity === 'Impure' ? 1.14 : 1;
    return MINE_TIME * purity * (this.hasDrill() ? 0.5 : 1);
  },
  nodeCenter(node, out = this._v2) {
    return out.set(node.x, node.y + 1.25, node.z);
  },
  findAimNode() {
    const cam = this.camera;
    cam.getWorldDirection(this._dir);
    const holding = this.mineHeld || this.simTime < this.mine.autoUntil;
    let best = null, bestScore = -Infinity;
    for (const n of this.world.nodes) {
      if (this.nodeOccupied(n)) continue;
      const d = Math.hypot(n.x - this.player.x, n.z - this.player.z);
      if (d > MINE_RANGE + 0.6) continue;
      this._v1.set(n.x, n.y + 1.25, n.z).sub(cam.position);
      const dist = this._v1.length();
      if (dist < 0.25) continue;
      const dot = this._v1.dot(this._dir) / dist;
      // While holding MINE, assist touch players by snapping to a node they
      // are standing next to even if the camera is not centred on it.
      const nearAssist = holding && d <= 3.7;
      if (!nearAssist && dot < (holding ? 0.08 : MINE_AIM_DOT)) continue;
      const score = dot - d * 0.012 + (nearAssist ? 0.16 : 0) + (n === this.mine.target ? 0.08 : 0);
      if (score > bestScore) { bestScore = score; best = n; }
    }
    return best;
  },

  beginMiningHold() {
    if (!this.started || this.mode === 'build' || this.ui?.isBlocked()) return;
    if (this.mineHeld) return;
    this.mineHeld = true;
    this.mine.holdStart = this.simTime;
    this.mine.autoUntil = 0;
    // Resolve a target immediately so a quick tap still completes one ore.
    const aim = this.findAimNode();
    if (aim) {
      if (this.mine.target !== aim) this.mine.progress = 0;
      this.mine.target = aim;
      this.aimNode = aim;
    }
    this.audio?.unlock();
    this.audio?.play('select');
  },

  endMiningHold() {
    if (!this.mineHeld) return;
    this.mineHeld = false;
    const m = this.mine;
    // A quick tap of MINE still completes one ore (forgiving on touch screens).
    if (m.target && this.simTime - m.holdStart < 0.22) {
      const remaining = Math.max(0.15, this.miningDuration(m.target) - m.progress + 0.05);
      m.autoUntil = this.simTime + remaining;
    }
  },

  startMiningNode(node) {
    if (!node || !this.started || this.mode === 'build') return false;
    if (this.nodeOccupied(node)) {
      this.ui?.toast('NODE OCCUPIED', 'This resource node already has an automated Miner.', 'warn', 1900);
      return false;
    }
    const d = Math.hypot(node.x - this.player.x, node.z - this.player.z);
    if (d > MINE_RANGE + 0.8) {
      this.audio?.play('error');
      this.ui?.toast('TOO FAR', `Move closer to the ${ITEMS[node.type]?.name || 'resource'} node, then tap MINE.`, 'warn', 2100);
      return false;
    }
    const m = this.mine;
    if (m.target !== node) m.progress = 0;
    m.target = node;
    m.autoUntil = this.simTime + this.miningDuration(node) + 0.12;
    this.aimNode = node;
    this.audio?.unlock();
    this.audio?.play('select');
    return true;
  },

  cancelMining() {
    this.mineHeld = false;
    const m = this.mine;
    m.autoUntil = 0;
    m.active = false;
    m.progress = 0;
    m.target = null;
    this.aimNode = null;
    this._tapNode = null;
  },

  harvestNode(node) {
    const item = node.type;
    const bonus = this.hasDrill() && Math.random() < 0.28;
    const amount = 1 + (bonus ? 1 : 0);
    this.state.inventory[item] = this.count(item) + amount;
    this.state.stats.mined = this.state.stats.mined || {};
    this.state.stats.mined[item] = (this.state.stats.mined[item] || 0) + amount;
    this.mine.lastYield = amount;
    this.mine.pulse = 1;
    this.mine.hitTimer = 0.38;
    this.spawnMineSparks(this.nodeCenter(node, this._v2), bonus ? 22 : 12);
    this.audio?.play('mineHit');
    this.ui?.pulseResource?.(item);
    this.ui?.miningGain?.(item, amount, bonus);
    this.checkObjectives();
    this.refreshUi();
    this.markDirty();
  },

  spawnMineSparks(center, count = 6) {
    const s = this.mineSparks;
    s.points.visible = true;
    for (let i = 0; i < count; i++) {
      const idx = s.head; s.head = (s.head + 1) % MINE_SPARK_COUNT;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.55;
      s.pos[idx * 3] = center.x + Math.cos(a) * r;
      s.pos[idx * 3 + 1] = center.y + (Math.random() - 0.35) * 0.7;
      s.pos[idx * 3 + 2] = center.z + Math.sin(a) * r;
      s.vel[idx].x = Math.cos(a) * (0.6 + Math.random() * 1.8);
      s.vel[idx].y = 1.0 + Math.random() * 2.8;
      s.vel[idx].z = Math.sin(a) * (0.6 + Math.random() * 1.8);
      s.life[idx] = 0.35 + Math.random() * 0.55;
      s.maxLife[idx] = s.life[idx];
    }
    s.points.geometry.attributes.position.needsUpdate = true;
  },

  updateMiningFx(dt) {
    const s = this.mineSparks;
    if (!s) return;
    let any = false;
    for (let i = 0; i < MINE_SPARK_COUNT; i++) {
      if (s.life[i] <= 0) continue;
      any = true;
      s.life[i] -= dt;
      if (s.life[i] <= 0) { s.pos[i * 3 + 1] = -999; continue; }
      s.vel[i].y -= 8.5 * dt;
      s.pos[i * 3] += s.vel[i].x * dt;
      s.pos[i * 3 + 1] += s.vel[i].y * dt;
      s.pos[i * 3 + 2] += s.vel[i].z * dt;
    }
    s.points.visible = any;
    if (any) s.points.geometry.attributes.position.needsUpdate = true;
    // Beam from the drill emitter to the target crystal.
    const m = this.mine;
    if (m.active && m.target) {
      const target = this.nodeCenter(m.target, this._v2);
      this.camera.getWorldDirection(this._dir);
      const right = this._v3.crossVectors(this._dir, this._up).normalize();
      const start = this._beamStart.copy(this.camera.position)
        .addScaledVector(this._dir, 0.62).addScaledVector(right, 0.17).addScaledVector(this._up, -0.18);
      const dir = this._beamDir.copy(target).sub(start);
      const len = Math.max(0.2, dir.length());
      dir.normalize();
      this.mineBeam.visible = true;
      this.mineBeam.position.copy(start).addScaledVector(dir, len * 0.5);
      this.mineBeam.quaternion.setFromUnitVectors(this._up, dir);
      this.mineBeam.scale.set(1, len, 1);
      this.mineBeam.material.opacity = 0.5 + Math.sin(this.simTime * 46) * 0.18 + m.progress * 0.12;
    } else {
      this.mineBeam.visible = false;
    }
  },

  updateMining(dt) {
    const m = this.mine;
    const exploring = this.started && this.mode !== 'build';
    if (!exploring) {
      this.mineHeld = false;
      m.active = false; m.progress = 0; m.autoUntil = 0;
      this.aimNode = null;
      this.viewTool.visible = false;
      this.mineBeam.visible = false;
      this.updateMiningFx(dt);
      this.ui?.updateMiningHUD?.(m, null, this);
      return;
    }
    this.viewTool.visible = true;
    this.viewTool.userData.update?.(dt, {
      mining: m.active, time: this.simTime, speed: Math.min(1, (this.player.speed || 0) / 5.5),
    });
    const now = this.simTime;
    const holding = this.mineHeld || now < m.autoUntil;
    let aim = this.findAimNode();

    // Drop a target whose node became occupied or is now out of reach.
    if (m.target) {
      const dist = Math.hypot(m.target.x - this.player.x, m.target.z - this.player.z);
      if (this.nodeOccupied(m.target) || dist > MINE_RANGE + 1.2) {
        if (aim === m.target) aim = null;
        m.target = null; m.progress = 0; m.autoUntil = 0;
      }
    }

    if (!holding) {
      if (m.target !== aim) { m.target = aim; m.progress = 0; }
      m.active = false;
      if (m.progress > 0) m.progress = Math.max(0, m.progress - dt * 1.8);
      this.aimNode = aim;
    } else {
      // Holding MINE keeps the chosen target even if aim drifts slightly.
      if (!m.target && aim) m.target = aim;
      this.aimNode = m.target || aim;
      if (m.target) {
        if (!m.active) { m.active = true; m.sparkTimer = 0; m.hitTimer = 0; }
        const dur = this.miningDuration(m.target);
        m.progress += dt;
        m.sparkTimer -= dt;
        if (m.sparkTimer <= 0) {
          m.sparkTimer = 0.23;
          this.spawnMineSparks(this.nodeCenter(m.target, this._v2), 2);
        }
        m.hitTimer -= dt;
        if (m.hitTimer <= 0) { m.hitTimer = 0.38; this.audio?.play('mine'); }
        if (m.progress >= dur) {
          const over = Math.min(0.18, m.progress - dur);
          m.progress = 0;
          this.harvestNode(m.target);
          if (this.mineHeld) {
            m.progress = over;
          } else {
            m.autoUntil = 0;
            m.active = false;
            m.progress = 0;
          }
        }
      } else {
        m.active = false;
      }
    }
    if (m.pulse > 0) m.pulse = Math.max(0, m.pulse - dt * 3.2);
    this.updateMiningFx(dt);
    this.ui?.updateMiningHUD?.(m, this.aimNode, this);
  },

  enterBuild(preselect) {
    if (!this.started) return;
    if (!this.hasUnlockedPlacement()) {
      this.audio?.play('error');
      this.ui?.toast('FABRICATOR LOCKED', 'Mine Iron Ore and craft the Miner Rig at the HUB to unlock your first machine.', 'warn', 3200);
      return;
    }
    this.cancelMining();
    this.mode = 'build';
    this.cursor.set(this.player.x, 0, this.player.z);
    this.ensureToolState();
    let tool = null;
    if (preselect && this.isToolUnlocked(preselect)) tool = preselect;
    if (!tool) {
      if (this.placementToolOrder().includes(this.state.tool) && this.isToolUnlocked(this.state.tool)) tool = this.state.tool;
      else tool = this.firstPlacementTool() || (this.isToolUnlocked('conveyor') ? 'conveyor' : 'demolish');
    }
    this.selectTool(tool, { fromEnter: true });
    if (this.ghost) this.ghost.visible = true;
    if (this.ui?.buildUi) this.ui.buildUi.classList.add('active');
    this.ui?.onModeChange?.('build');
    this.audio?.play('open');
    if (this.inspected) this.closeInspector();
  },

  enterExplore(silent = false) {
    this.mode = 'explore';
    this.linkSource = null;
    this.cancelMining();
    this.clearGhost();
    this.ghostPad.visible = false;
    this.closeInspector();
    if (this.ui?.buildUi) this.ui.buildUi.classList.remove('active');
    this.ui?.onModeChange?.('explore');
    if (!silent) this.audio?.play('close');
    this.markDirty();
    this.refreshUi();
  },

  selectTool(tool, opts = {}) {
    if (this.mode !== 'build') return;
    if (!SPECS[tool] && tool !== 'demolish') return;
    this.ensureToolState();
    if (!this.isToolUnlocked(tool)) {
      const rec = toolRecipeForUnlock(tool);
      const spec = SPECS[tool];
      this.audio?.play('error');
      this.ui?.toast(
        'TOOL LOCKED',
        rec ? `Craft ${rec.name} at the HUB Fabricator to unlock ${spec?.name || tool}.` : 'Craft this tool at the HUB Fabricator first.',
        'warn', 2400,
      );
      return;
    }
    this.state.tool = tool;
    this.linkSource = null;
    if (this.inspected) this.closeInspector();
    if (tool === 'conveyor' || tool === 'demolish') {
      this.clearGhost();
    } else {
      if (!this.ghost || this.ghost.userData.type !== tool) {
        this.clearGhost();
        this.ghost = makeGhost(tool);
        this.scene.add(this.ghost);
      }
      this.ghost.visible = true;
      if (tool === 'miner') {
        const node = this.starterNode(this.player.x, this.player.z, 26) || this.starterNode(this.cursor.x, this.cursor.z, 26);
        if (node) {
          this.cursor.set(node.x, 0, node.z);
          this.ghostRot = Math.atan2(this.hub.x - node.x, this.hub.z - node.z);
        }
      }
    }
    this.updateGhost();
    this.refreshUi();
    this.markDirty();
  },

  clearGhost() {
    if (this.ghost) {
      this.scene.remove(this.ghost);
      this.ghost.traverse(o => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
      this.ghost = null;
    }
    this.ghostPlan = null;
    if (this.ghostPad) this.ghostPad.visible = false;
  },

  setBuildRecipe(type, recipeId) {
    if (type !== 'constructor' && type !== 'assembler') return;
    if (!recipeById(type, recipeId)) return;
    this.state.recipeSel[type] = recipeId;
    this.audio?.play('click');
    this.refreshUi();
    this.markDirty();
  },

  rotateGhost() {
    if (this.mode !== 'build' || !this.ghost) return;
    this.ghostRot = normAngle(this.ghostRot + Math.PI / 2);
    this.state.ghostRot = this.ghostRot;
    this.updateGhost();
    this.audio?.play('rotate');
    this.ui?.pulseGhostButton?.('rotate');
  },

  updateBuildCursor(dt, mx, mz, yaw) {
    if (!this.started || this.mode !== 'build') return;
    const len = Math.hypot(mx, mz);
    if (len > 0.02) {
      const k = Math.min(1, len) / len;
      mx *= k; mz *= k;
      const fx = Math.sin(yaw), fz = -Math.cos(yaw);
      const rx = Math.cos(yaw), rz = Math.sin(yaw);
      const dx = rx * mx + fx * mz, dz = rz * mx + fz * mz;
      const speed = 9.2;
      this.cursor.x += dx * speed * dt;
      this.cursor.z += dz * speed * dt;
      const px = this.cursor.x - this.player.x, pz = this.cursor.z - this.player.z;
      const d = Math.hypot(px, pz);
      if (d > BUILD_RANGE - 0.2) {
        this.cursor.x = this.player.x + px / d * (BUILD_RANGE - 0.2);
        this.cursor.z = this.player.z + pz / d * (BUILD_RANGE - 0.2);
      }
    }
    this.updateGhost();
  },

  updateGhost() {
    if (this.mode !== 'build' || !this.ghost || this.inspected) {
      if (this.ghost) this.ghost.visible = false;
      if (this.ghostPad) this.ghostPad.visible = false;
      this.ghostPlan = null;
      this.ui?.onGhostUpdate?.(null);
      return;
    }
    const type = this.ghost.userData.type;
    const spec = SPECS[type];
    let x, z, valid = true, reason = '', node = null;
    const raw = this.cursor;
    if (type === 'miner') {
      node = this.nearestNode(raw.x, raw.z, 4.4);
      if (node) { x = node.x; z = node.z; }
      else { x = Math.round(raw.x / 2) * 2; z = Math.round(raw.z / 2) * 2; }
    } else {
      x = Math.round(raw.x / 2) * 2; z = Math.round(raw.z / 2) * 2;
    }
    const distPlayer = Math.hypot(x - this.player.x, z - this.player.z);
    if (type === 'miner' && !node) { valid = false; reason = 'Place on a glowing resource node'; }
    else if (type === 'miner' && this.nodeOccupied(node)) { valid = false; reason = 'This node already has a Miner'; }
    else if (distPlayer > BUILD_RANGE) { valid = false; reason = 'Out of build range — move closer'; }
    else if (Math.hypot(x, z) > 48) { valid = false; reason = 'Outside the landing zone'; }
    else if (type !== 'miner') {
      if (Math.hypot(x - this.hub.x, z - this.hub.z) < HUB_RADIUS + spec.radius) { valid = false; reason = 'Too close to the HUB'; }
      if (valid) {
        for (const n of this.world.nodes) {
          if (Math.hypot(x - n.x, z - n.z) < spec.radius + 2.15) { valid = false; reason = 'Clear the resource node first'; break; }
        }
      }
      if (valid) {
        for (const o of this.state.buildings) {
          const oSpec = SPECS[o.type];
          if (o.type === 'miner' && o.nodeId) {
            const n = this.nodeById(o.nodeId);
            if (n && Math.hypot(x - n.x, z - n.z) < spec.radius + 2.15) { valid = false; reason = 'Clear the resource node first'; break; }
          } else if (Math.hypot(x - o.x, z - o.z) < (spec.radius + oSpec.radius) * 0.88) { valid = false; reason = 'Space is occupied'; break; }
        }
      }
    }
    if (valid) {
      for (const [k, v] of Object.entries(spec.cost || {})) {
        if (this.count(k) < v) { valid = false; reason = `Not enough ${ITEMS[k]?.name || k}`; break; }
      }
    }
    const y = this.heightAt(x, z);
    const rot = this.ghostRot;
    this.ghost.visible = true;
    this.ghost.position.set(x, y, z);
    this.ghost.rotation.y = rot;
    setGhostValid(this.ghost, valid);
    const padScale = type === 'pole' ? 0.55 : type === 'miner' ? 2.05 : spec.radius * 0.95;
    this.ghostPad.visible = true;
    this.ghostPad.position.set(x, y + 0.07, z);
    this.ghostPad.scale.setScalar(padScale);
    this.ghostPad.material.color.setHex(valid ? 0x6dffa0 : 0xff5b4a);
    this.ghostPad.material.opacity = 0.42 + 0.16 * Math.sin(this.simTime * 4.2) + this.padPulse * 0.45;
    this.ghostPad.rotation.z = this.simTime * 0.35;
    this.ghostPlan = { type, x, y, z, rot, node, valid, reason };
    this.ui?.onGhostUpdate?.(this.ghostPlan);
  },

  placeGhost() {
    if (this.mode !== 'build' || !this.ghost) {
      this.ui?.toast('NO TOOL SELECTED', 'Pick a machine from the build bar first.', 'info', 1800);
      return false;
    }
    if (this.inspected) this.closeInspector();
    this.updateGhost();
    const p = this.ghostPlan;
    if (!p) return false;
    if (!p.valid) {
      this.audio?.play('error');
      this.ui?.toast('CANNOT PLACE', p.reason || 'Invalid position', 'warn', 1800);
      this.ui?.shakePlaceButton?.();
      return false;
    }
    const spec = SPECS[p.type];
    const cost = spec.cost;
    this.pay(cost);
    const b = this.spawnBuilding({
      type: p.type, x: p.x, z: p.z, rot: p.rot, nodeId: p.node?.id || null,
      recipeId: p.type === 'constructor' ? this.state.recipeSel.constructor : p.type === 'assembler' ? this.state.recipeSel.assembler : null,
    });
    b.y = p.y; b.group.position.y = p.y;
    this.state.stats.placed++;
    this.recomputePower();
    this.padPulse = 1;
    this.audio?.play('place');
    this.ui?.pulseBuild?.();
    this.ui?.toast(`${spec.name} ONLINE`, `−${this.costText(cost)}`, 'success', 1900);
    if (p.type !== 'storage' && !b.powered) {
      window.setTimeout(() => {
        if (this.state.buildings.includes(b) && !b.powered && !this.power.overloaded) {
          this.ui?.toast('NO POWER', 'Place a POWER POLE within 13 m to connect this machine.', 'warn', 3400);
        }
      }, 900);
    }
    if (p.type !== 'miner') {
      this.state.ghostRot = this.ghostRot;
    }
    this.updateGhost();
    this.checkObjectives();
    this.refreshUi();
    this.markDirty();
    return true;
  },

  pickAt(clientX, clientY) {
    const rect = this.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return {};
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const roots = [
      this.hub.group,
      ...this.state.buildings.map(b => b.group),
      ...this.state.belts.map(b => b.group),
      ...this.world.nodes.map(n => n.group),
    ];
    const hits = this.raycaster.intersectObjects(roots, true);
    for (const h of hits) {
      if (!h.object.visible) continue;
      let o = h.object;
      while (o) {
        if (o.userData.owner) return { device: o.userData.owner, point: h.point };
        if (o.userData.beltId != null) {
          const belt = this.state.belts.find(x => x.id === o.userData.beltId);
          if (belt) return { belt, point: h.point };
        }
        if (o.userData.nodeRef) return { node: o.userData.nodeRef, point: h.point };
        o = o.parent;
      }
    }
    const th = this.raycaster.intersectObject(this.world.terrain, false)[0];
    if (th) return { terrain: true, point: th.point };
    return {};
  },

  handleTap(clientX, clientY) {
    if (!this.started) return;
    const pick = this.pickAt(clientX, clientY);
    if (this.mode !== 'build') {
      if (pick.device) { this.openInspector(pick.device); return; }
      if (pick.node) {
        if (this.nodeOccupied(pick.node)) {
          const miner = this.state.buildings.find(b => b.type === 'miner' && b.nodeId === pick.node.id);
          if (miner) this.openInspector(miner);
          else this.ui?.toast('NODE OCCUPIED', 'This node already has an automated Miner.', 'info', 1700);
        } else {
          this.startMiningNode(pick.node);
        }
      }
      return;
    }
    if (this.state.tool === 'demolish') {
      if (pick.device) {
        if (pick.device.id === 'hub') this.ui?.toast('HUB LOCKED', 'Orbital infrastructure cannot be demolished.', 'warn', 1800);
        else this.demolishDevice(pick.device);
      } else if (pick.belt) {
        this.removeBelt(pick.belt, true);
        this.ui?.toast('CONVEYOR RECYCLED', '+2 Iron Plates refunded', 'info', 1600);
        this.refreshUi();
      }
      return;
    }
    if (this.state.tool === 'conveyor') {
      if (pick.device) this.handleLinkTap(pick.device);
      else if (pick.terrain && this.linkSource) {
        this.linkSource = null; this.audio?.play('close');
        this.ui?.toast('LINK CANCELLED', 'Tap a source machine to start a new conveyor.', 'info', 1500);
        this.refreshUi();
      }
      return;
    }
    // placement tools: tapping an existing building inspects it, tapping ground moves the ghost
    if (pick.device) { this.openInspector(pick.device); return; }
    if (pick.terrain) {
      this.cursor.x = pick.point.x; this.cursor.z = pick.point.z;
      const px = this.cursor.x - this.player.x, pz = this.cursor.z - this.player.z;
      const d = Math.hypot(px, pz);
      if (d > BUILD_RANGE - 0.2) {
        this.cursor.x = this.player.x + px / d * (BUILD_RANGE - 0.2);
        this.cursor.z = this.player.z + pz / d * (BUILD_RANGE - 0.2);
      }
      this.updateGhost();
    }
  },

  openInspector(device) {
    if (!device) return;
    this.inspected = device;
    this.ui?.openInspector?.(device);
    this.audio?.play('click');
    if (this.mode === 'build') this.updateGhost();
  },

  closeInspector() {
    if (!this.inspected) return;
    this.inspected = null;
    this.ui?.closeInspector?.();
    if (this.mode === 'build' && this.ghost) this.updateGhost();
  },

  beginLinkFrom(device) {
    if (!device || !SPECS[device.type]?.output) {
      this.ui?.toast('NO OUTPUT PORT', 'This structure cannot start a conveyor.', 'warn', 2000);
      return;
    }
    if (!this.isToolUnlocked('conveyor')) {
      const rec = toolRecipeForUnlock('conveyor');
      this.audio?.play('error');
      this.ui?.toast('CONVEYOR KIT REQUIRED', `Craft ${rec?.name || 'the Conveyor Kit'} at the HUB Fabricator to link machines.`, 'warn', 2600);
      return;
    }
    if (this.mode !== 'build') this.enterBuild('conveyor');
    else this.selectTool('conveyor');
    this.linkSource = device;
    this.closeInspector();
    const outs = this.outputTypesFor(device).slice(0, 3).map(k => ITEMS[k]?.name || k).join(' / ');
    this.ui?.toast('SELECT DESTINATION', `Tap a machine that accepts ${outs}.`, 'info', 2600);
    this.refreshUi();
  },

  linkMachines(source, target) {
    if (!source || !target) return { ok: false, msg: 'Pick two machines' };
    if (source === target) return { ok: false, msg: 'Pick a different destination' };
    const srcSpec = SPECS[source.type], tgtSpec = SPECS[target.type];
    if (!srcSpec?.output) return { ok: false, msg: `${srcSpec?.short || 'Source'} has no output port` };
    if (!tgtSpec?.inputs?.length) return { ok: false, msg: `${tgtSpec?.short || 'Target'} has no input port` };
    if (this.state.belts.some(b => b.sourceId === source.id && b.targetId === target.id)) {
      return { ok: false, msg: 'These machines are already linked' };
    }
    const outs = this.outputTypesFor(source);
    const compatible = outs.filter(it => this.recipeAccepts(target, it));
    if (!compatible.length) {
      return { ok: false, msg: `${tgtSpec.short} does not accept ${ITEMS[outs[0]]?.name || 'that item'}` };
    }
    if (!this.canAfford(SPECS.conveyor.cost)) return { ok: false, msg: 'Need 2 Iron Plates to build a conveyor' };
    this.pay(SPECS.conveyor.cost);
    this.state.stats.links++;
    const belt = this.createBelt(source, target);
    this.audio?.play('belt');
    this.markDirty();
    this.refreshUi();
    return { ok: true, belt };
  },

  handleLinkTap(device) {
    if (!device) return;
    if (!this.linkSource) {
      if (device.type === 'pole') { this.ui?.toast('NO ITEM PORTS', 'Power poles only carry electricity.', 'warn', 1800); return; }
      if (!SPECS[device.type]?.output) { this.ui?.toast('NO OUTPUT PORT', `${SPECS[device.type]?.short || 'This structure'} has no output.`, 'warn', 1800); return; }
      this.linkSource = device;
      this.audio?.play('select');
      const outs = this.outputTypesFor(device).slice(0, 3).map(k => ITEMS[k]?.name || k).join(' / ');
      this.ui?.toast('SOURCE SELECTED', `Now tap a destination for ${outs} — or the HUB to ship.`, 'info', 2400);
      this.refreshUi();
      return;
    }
    if (this.linkSource === device) {
      this.linkSource = null;
      this.audio?.play('close');
      this.ui?.toast('LINK CANCELLED', 'Tap a source machine to start again.', 'info', 1400);
      this.refreshUi();
      return;
    }
    const src = this.linkSource;
    const res = this.linkMachines(src, device);
    if (!res.ok) {
      this.audio?.play('error');
      this.ui?.toast('LINK FAILED', res.msg, 'warn', 2200);
      // if the player tapped another valid source, switch to it
      if (SPECS[device.type]?.output && !this.state.belts.some(b => b.sourceId === src.id && b.targetId === device.id)) {
        // Keep the current source unless the tapped machine clearly cannot be a target
        if (!SPECS[device.type]?.inputs?.length || device.type === 'pole') { this.linkSource = null; }
      }
      this.refreshUi();
      return;
    }
    this.audio?.play('link');
    this.ui?.toast(`CONVEYOR LINKED`, `${SPECS[src.type].short} → ${SPECS[device.type].short} · −2 Iron Plates`, 'success', 2000);
    // chain linking: if the target also has an output, continue from it
    this.linkSource = SPECS[device.type]?.output ? device : null;
    this.checkObjectives();
    this.refreshUi();
    this.markDirty();
  },

  setRecipe(device, recipeId) {
    if (!device || (device.type !== 'constructor' && device.type !== 'assembler')) return false;
    const rec = recipeById(device.type, recipeId);
    if (!rec) return false;
    if (device.recipeId === recipeId) return true;
    if (device.crafting) {
      const old = recipeById(device.type, device.recipeId);
      if (old) for (const [k, v] of Object.entries(old.in)) device.inputs[k] = (device.inputs[k] || 0) + v;
      device.crafting = false; device.progress = 0;
    }
    let returned = 0;
    for (const [k, v] of Object.entries(device.inputs)) {
      if (v > 0) { this.state.inventory[k] = this.count(k) + v; returned += v; }
    }
    device.inputs = {}; device.inputsTotal = 0;
    device.recipeId = recipeId; device.status = 'no_input';
    this.audio?.play('recipe');
    this.ui?.toast(`${SPECS[device.type].short} RECIPE SET`, `${rec.name} — ${rec.blurb}${returned ? ' · inputs returned' : ''}`, 'info', 2400);
    this.refreshUi();
    this.markDirty();
    return true;
  },

  feedMachine(device, item, amount = 1) {
    if (!device) return 0;
    if (!this.allowFeedTypes(device).includes(item)) return 0;
    let n = 0;
    for (let i = 0; i < amount; i++) {
      if (this.count(item) <= 0) break;
      if ((device.inputs[item] || 0) >= INPUT_CAP_PER_ITEM) break;
      if (totalMap(device.inputs) >= INPUT_CAP_TOTAL) break;
      this.state.inventory[item]--;
      device.inputs[item] = (device.inputs[item] || 0) + 1;
      n++;
    }
    if (n > 0) {
      device.inputsTotal = totalMap(device.inputs);
      this.audio?.play('feed');
      this.markDirty();
      this.refreshUi();
    } else {
      this.audio?.play('error');
    }
    return n;
  },

  demolishDevice(device) {
    if (!device || device.id === 'hub') return;
    const spec = SPECS[device.type];
    const name = spec.name, costText = this.costText(spec.cost);
    this.removeBuilding(device);
    this.audio?.play('demolish');
    this.ui?.toast(`${name} RECYCLED`, `Refunded ${costText}`, 'info', 2000);
    this.refreshUi();
  },

  onProduced(device, item, count) {
    this.ui?.pulseResource?.(item);
  },

  onHubDelivery(item) {
    this.hub.group.userData.pulse?.();
    this.audio?.play('delivery');
    if (item === 'smart_plating' && !this.state.freeplay) {
      const d = this.state.hubDelivered.smart_plating || 0;
      const target = STAGES[STAGES.length - 1].target;
      this.ui?.toast('HUB RECEIVED SMART PLATING', `${Math.min(d, target)} / ${target} delivered to orbit`, 'hub', 2600);
    } else if (this.simTime - this.lastHubToast > 1.5) {
      this.lastHubToast = this.simTime;
      this.ui?.toast('HUB RECEIVED', `+1 ${ITEMS[item]?.name || item} shipped`, 'info', 1400);
    }
    this.checkObjectives();
  },

  checkObjectives(force = false) {
    if (!this.started) return false;
    let advanced = false, guard = 0;
    while (!this.state.freeplay && this.state.stage < STAGES.length && guard++ < 4) {
      const st = STAGES[this.state.stage];
      if (st.progress(this.state) < st.target) break;
      const rewardText = Object.entries(st.reward || {}).map(([k, v]) => `+${v} ${ITEMS[k]?.name || k}`).join(', ');
      this.addItems(st.reward || {});
      this.state.stage++;
      advanced = true;
      this.ui?.flashObjective?.();
      this.audio?.play('objective');
      if (this.state.stage >= STAGES.length) {
        this.completePhase();
      } else {
        this.ui?.toast('OBJECTIVE COMPLETE', `${st.tag} ✓${rewardText ? `  Reward: ${rewardText}` : ''}`, 'success', 4200);
      }
    }
    if (advanced) { this.refreshUi(); this.markDirty(); }
    return advanced;
  },

  completePhase() {
    this.state.freeplay = true;
    this.padPulse = 1;
    this.victoryTimer = 2.7;
    this.victoryShown = false;
    this.hub.group.userData.launch?.();
    this.audio?.play('victory');
    this.ui?.celebrate?.();
    this.ui?.toast('ORBITAL SHIPMENT AWAY', 'Phase I complete. Smart Plating is climbing the elevator beam!', 'success', 5200);
    this.save();
  },

  refreshUi() {
    this.ui?.refreshHud?.();
    this.ui?.refreshInspector?.();
    this.ui?.syncBuildUi?.();
  },

  jumpPlayer() {
    if (!this.started || this.mode !== 'explore') return;
    if (this.player.grounded) {
      this.player.vy = 6.4; this.player.grounded = false;
      this.audio?.play('jump');
    }
  },

  updatePlayer(dt, mx, mz, camYaw, time) {
    const p = this.player;
    if (this.mode !== 'explore') {
      // idle while in build mode
      p.vx += (0 - p.vx) * Math.min(1, dt * 12);
      p.vz += (0 - p.vz) * Math.min(1, dt * 12);
      p.speed = Math.hypot(p.vx, p.vz);
      p.moving = p.speed > 0.4;
      this.playerModel.position.set(p.x, p.y, p.z);
      this.playerModel.userData.update(dt, {
        moving: p.moving, speedNorm: p.speed / 5.4, grounded: p.grounded, verticalVel: p.vy, time,
      });
      return;
    }
    let len = Math.hypot(mx, mz);
    if (len > 1) { mx /= len; mz /= len; len = 1; }
    const fx = Math.sin(camYaw), fz = -Math.cos(camYaw);
    const rx = Math.cos(camYaw), rz = Math.sin(camYaw);
    const dx = rx * mx + fx * mz, dz = rz * mx + fz * mz;
    const speedTarget = 5.5;
    const accel = 1 - Math.exp(-dt * (len > 0.05 ? 13 : 16));
    p.vx += (dx * speedTarget - p.vx) * accel;
    p.vz += (dz * speedTarget - p.vz) * accel;
    let nx = p.x + p.vx * dt, nz = p.z + p.vz * dt;
    // keep inside playable area
    const rad = Math.hypot(nx, nz);
    if (rad > 72) { nx = nx / rad * 72; nz = nz / rad * 72; }
    // collisions
    const solved = this.resolveCollisions(nx, nz);
    p.x = solved.x; p.z = solved.z;
    // jumping / gravity
    const groundY = this.heightAt(p.x, p.z);
    if (!p.grounded) {
      p.vy -= 19 * dt;
      p.y += p.vy * dt;
      if (p.y <= groundY) { p.y = groundY; p.vy = 0; p.grounded = true; this.audio?.play('land'); }
    } else {
      p.y += (groundY - p.y) * Math.min(1, dt * 16);
      if (Math.abs(groundY - p.y) > 1.2) p.y = groundY;
    }
    p.speed = Math.hypot(p.vx, p.vz);
    p.moving = p.speed > 0.45;
    if (p.moving) {
      const target = Math.atan2(p.vx, p.vz);
      p.facing = angleLerp(p.facing, target, 1 - Math.exp(-dt * 12));
    }
    this.playerModel.position.set(p.x, p.y, p.z);
    this.playerModel.rotation.y = p.facing;
    this.playerModel.userData.update(dt, {
      moving: p.moving, speedNorm: Math.min(1, p.speed / speedTarget), grounded: p.grounded, verticalVel: p.vy, time,
    });
  },

  resolveCollisions(x, z) {
    const colliders = [{ x: this.hub.x, z: this.hub.z, r: 5.15 }];
    for (const n of this.world.nodes) colliders.push({ x: n.x, z: n.z, r: 2.05 });
    for (const b of this.state.buildings) {
      const sp = SPECS[b.type];
      let r = sp.radius * 0.82;
      if (b.type === 'pole') r = 0.3;
      if (b.type === 'miner' && b.nodeId) { const n = this.nodeById(b.nodeId); if (n) { colliders.push({ x: n.x, z: n.z, r: 2.05 }); continue; } }
      colliders.push({ x: b.x, z: b.z, r: r + 0.35 });
    }
    let px = x, pz = z;
    for (let pass = 0; pass < 3; pass++) {
      for (const c of colliders) {
        const dx = px - c.x, dz = pz - c.z;
        const d = Math.hypot(dx, dz);
        if (d < c.r) {
          const push = c.r - d;
          if (d > 0.0001) { px += dx / d * push; pz += dz / d * push; }
          else { px += c.r; }
        }
      }
    }
    return { x: px, z: pz };
  },

  updateSelectionRing(time) {
    let target = null, radius = 1.8, color = 0xff9a45;
    if (this.mode === 'build' && this.linkSource) {
      target = this.linkSource;
      radius = target.id === 'hub' ? 5.2 : SPECS[target.type].radius;
    } else if (this.inspected) {
      target = this.inspected;
      radius = target.id === 'hub' ? 5.3 : SPECS[target.type].radius + 0.25;
    }
    if (target) {
      this.selectRing.visible = true;
      this.selectRing.position.set(target.x, this.heightAt(target.x, target.z) + 0.1, target.z);
      this.selectRing.scale.setScalar(radius * 1.2);
      this.selectRing.material.opacity = 0.6 + 0.25 * Math.sin(time * 5);
      this.selectRing.rotation.z = time * 0.25;
    } else {
      this.selectRing.visible = false;
    }
  },

  /** Where the soft objective beacon should rest (null hides it). */
  guideTarget() {
    if (!this.started || this.state.freeplay) return null;
    const stage = this.state.stage;
    if (stage === 0) {
      const node = (this.aimNode && !this.nodeOccupied(this.aimNode))
        ? this.aimNode
        : this.nearestNode(this.player.x, this.player.z, 32, true);
      return node ? { x: node.x, y: node.y, z: node.z, radius: 1.75, color: 0x65dcff, gem: 0x9be8ff } : null;
    }
    if (stage === 3) {
      const node = this.nearestNode(this.player.x, this.player.z, 26, true);
      return node ? { x: node.x, y: node.y, z: node.z, radius: 2.0, color: 0x7bf29a, gem: 0xb4ffc8 } : null;
    }
    const hubStages = [1, 2, 4, 5, 8, 11, 12, 14];
    if (hubStages.includes(stage)) {
      return {
        x: this.hub.x, y: this.hub.y, z: this.hub.z, radius: 5.5,
        color: stage === 14 ? 0x65dcff : 0xff9a45,
        gem: stage === 14 ? 0x9be8ff : 0xffc57e,
        gemY: 8.9,
      };
    }
    return null;
  },

  updateGuide(time) {
    if (!this.guide) return;
    const tgt = time >= 0 && this.mode !== 'build' ? this.guideTarget() : null;
    if (!tgt) { this.guide.visible = false; return; }
    const u = this.guide.userData;
    this.guide.visible = true;
    this.guide.position.set(tgt.x, tgt.y + 0.04, tgt.z);
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.2);
    const base = tgt.radius;
    u.ring.scale.setScalar(base * (0.96 + pulse * 0.05));
    u.outer.scale.setScalar(base * (1.02 + pulse * 0.08));
    u.outer.rotation.z = time * 0.25;
    u.ringMat.color.setHex(tgt.color);
    u.outerMat.color.setHex(tgt.color);
    u.ringMat.opacity = 0.4 + pulse * 0.26;
    u.outerMat.opacity = 0.16 + pulse * 0.18;
    u.gemMat.color.setHex(tgt.gem || tgt.color);
    u.gemMat.opacity = 0.65 + pulse * 0.3;
    u.gem.rotation.y = time * 1.25;
    u.gem.position.y = (tgt.gemY || 3.15) + Math.sin(time * 1.8) * 0.22;
    u.gem.scale.setScalar(0.9 + pulse * 0.12);
  },

  /** Ambient animation while the start screen is shown (simulation paused). */
  updateAmbient(dt, time) {
    if (this.viewTool) this.viewTool.visible = false;
    if (this.mineBeam) this.mineBeam.visible = false;
    this.hub.group.userData.anim?.(dt, true, time);
    for (const b of this.state.buildings) b.group.userData.anim?.(dt, false, time);
    this.playerModel.userData.update(dt, { moving: false, speedNorm: 0, grounded: true, verticalVel: 0, time });
    this.updateSelectionRing(time);
  },

  update(dt) {
    this.simTime += dt;
    if (this.victoryTimer > 0) {
      this.victoryTimer -= dt;
      if (this.victoryTimer <= 0 && !this.victoryShown) {
        this.victoryShown = true;
        this.ui?.showVictory?.(this.victoryStats());
      }
    }
    if (this.padPulse > 0) this.padPulse = Math.max(0, this.padPulse - dt * 2.6);
    // hub animation
    this.hub.group.userData.anim?.(dt, true, this.simTime);
    // machines
    for (const b of this.state.buildings) {
      this.updateMachine(b, dt, this.simTime);
      b.group.userData.anim?.(dt, b.working, this.simTime);
    }
    this.pushOutputs();
    this.updateBelts(dt);
    this.updateSelectionRing(this.simTime);
    if (this.mode === 'build' && this.ghost) this.updateGhost();
    this.updateMining(dt);
    // objective check at 4 Hz
    this.objTimer -= dt;
    if (this.objTimer <= 0) { this.objTimer = 0.25; this.checkObjectives(); }
    // periodic HUD refresh (power, progress bars, inspector buffers)
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.2;
      this.ui?.refreshHud?.();
      if (this.inspected) this.ui?.refreshInspector?.();
      if (this.mode === 'build') this.ui?.syncBuildUi?.();
    }
    // autosave
    if (this.dirty) {
      this.saveTimer -= dt;
      if (this.saveTimer <= 0) this.save();
    }
    if (this.ui?.updateWorldLabels) this.ui.updateWorldLabels();
  },

  victoryStats() {
    const s = this.state;
    const p = s.stats.produced;
    return {
      placed: s.buildings.length,
      links: s.belts.length,
      produced: Object.values(p).reduce((a, b) => a + b, 0),
      delivered: Object.values(s.hubDelivered).reduce((a, b) => a + b, 0),
      smart: s.hubDelivered.smart_plating || 0,
    };
  },
});
