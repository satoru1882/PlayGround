import * as THREE from 'three';
import { SPECS, TOOL_ORDER } from './models.js';
import {
  ITEMS, STAGES, CONSTRUCTOR_RECIPES, ASSEMBLER_RECIPES, SMELTER_RECIPES,
  recipeById, displayRecipe, activeRecipe, INPUT_CAP_PER_ITEM, INPUT_CAP_TOTAL, STORAGE_CAP,
  TOOL_RECIPES, toolRecipeById,
} from './recipes.js';

const $ = (sel, root = document) => root.querySelector(sel);
const RESOURCE_STRIP = ['iron_ore', 'iron_plate', 'concrete', 'iron_rod', 'reinforced_plate', 'smart_plating'];
const QUALITY_DESC = {
  low: 'Fastest · shadows and bloom off, reduced resolution for smooth touch play.',
  medium: 'Balanced · crisp shadows, light bloom and adaptive resolution.',
  high: 'Best visuals · high-resolution soft shadows, full bloom and native resolution.',
};

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */
const TOOL_ICONS = {
  miner: `<path d="M4 21h16M7 21V9l5-4 5 4v12"/><path d="M9 9h6M12 5v6"/><path d="m12 11-2.2 2.2L12 17l2.2-3.8L12 11Z"/><path d="M5.5 13h1.2M17.3 13h1.2"/>`,
  smelter: `<path d="M5 21V8l4-3h6l4 3v13"/><path d="M5 21h14M8 11h8v6H8z"/><path d="M12 16.8c-1.5-1.1-1.5-2.7 0-4 1.5 1.3 1.5 2.9 0 4Z"/><path d="M15.5 5V2.8M18 5.6V3.5"/>`,
  constructor: `<path d="M4 21h16M5 4h14v3.5H5zM7.5 7.5v4M16.5 7.5v4M9.5 8.5v3.5h5V8.5"/><path d="M8 14h8l1.4 4.5H6.6L8 14Z"/><path d="M12 14v4.5"/>`,
  assembler: `<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.8v6.2M12 13 7 16M12 13l5 3"/><circle cx="6.4" cy="17.2" r="1.7"/><circle cx="17.6" cy="17.2" r="1.7"/><path d="M3 21h18M8 21v-2.2M16 21v-2.2"/>`,
  storage: `<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.6M16 5.2 8 9.8"/>`,
  pole: `<path d="M12 21V7M6 9.5h12M8 13h8M4 21h16"/><path d="M6 9.5V6M12 9.5V4.5M18 9.5V6"/><circle cx="6" cy="5" r="1"/><circle cx="12" cy="3.6" r="1"/><circle cx="18" cy="5" r="1"/>`,
  conveyor: `<rect x="2.5" y="9.5" width="19" height="7" rx="3.5"/><circle cx="6.5" cy="13" r="1.5"/><circle cx="17.5" cy="13" r="1.5"/><path d="M9 6.5h6M12 3.5v3M9.5 13h5M12.5 11l2 2-2 2"/>`,
  demolish: `<path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/><path d="m17 3 3 3M20 3l-3 3"/>`,
};

const ITEM_SHAPES = {
  ore: `<path d="M12 3 20 8l-2 9-9 2-5-7 3-6 5-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 6 5 4 6-2M12 10l1 8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="m10.5 5.5-1.8 4.3" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`,
  limestone: `<path d="M4 10 10 5l8 2 2 8-7 5-7-3-2-7Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 10 7 3 9-6M11 13l2 7M11 13l4-4" stroke="rgba(0,0,0,.24)" stroke-width="1.2" fill="none"/>`,
  coal: `<path d="m5 16 1-7 5-4 6 2 3 7-4 6-7-1-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.32)" stroke-width="1.2" stroke-linejoin="round"/><path d="m7 11 4 3 6-2M11 14l1 5" stroke="rgba(255,255,255,.22)" stroke-width="1.2" fill="none"/>`,
  ingot: `<path d="M5 14.5h13l2-5.5H7l-2 5.5Z" fill="var(--c)" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><path d="M5 14.5V18h13l2-3.5H5Z" fill="rgba(0,0,0,.28)"/><path d="M8 11.8h7" stroke="rgba(255,255,255,.45)" stroke-width="1.1"/>`,
  plate: `<path d="m4 8.5 12-4.5 4 3L8 11.5l-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="m4 11.5 12-4.5 4 3-12 4.5-4-3Z" fill="rgba(0,0,0,.32)"/><path d="m4 14.5 12-4.5 4 3-12 4.5-4-3Z" fill="var(--c)" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/>`,
  rod: `<path d="M6.5 19 18 6.5" stroke="rgba(0,0,0,.4)" stroke-width="5.5" stroke-linecap="round"/><path d="M6 18.5 17.5 6" stroke="var(--c)" stroke-width="4.6" stroke-linecap="round"/><path d="M7 17.5 17.5 6.5" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="5.5" r="2.4" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1"/>`,
  screw: `<circle cx="12" cy="12" r="8" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2"/><path d="M8 12a4 4 0 1 1 4 4M7.5 9.7h9M7.5 12h9M8.5 14.3h7" stroke="rgba(0,0,0,.45)" stroke-width="1.3" fill="none"/><circle cx="12" cy="12" r="1.2" fill="rgba(0,0,0,.45)"/>`,
  wire: `<circle cx="8.5" cy="12" r="5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3.2"/><circle cx="8.2" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.7"/><circle cx="14" cy="12" r="5" fill="none" stroke="var(--c)" stroke-width="2.4"/><circle cx="14" cy="12" r="5" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.1"/><path d="m18 8.2 3-2.2M18 15.8l3 2.2" stroke="var(--c)" stroke-width="2.2" stroke-linecap="round"/>`,
  block: `<path d="M4 8 12 4l8 4v8l-8 4-8-4V8Z" fill="var(--c)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linejoin="round"/><path d="m4 8 8 4 8-4M12 12v8" stroke="rgba(0,0,0,.3)" stroke-width="1.2" fill="none"/><path d="M8 6v4M16 6v4" stroke="rgba(255,255,255,.34)" stroke-width="1.2"/><circle cx="8" cy="8" r=".7" fill="rgba(0,0,0,.3)"/>`,
  reinforced: `<path d="m3 8 11-4 7 4v7l-11 5-7-5V8Z" fill="var(--c)" stroke="rgba(255,255,255,.4)" stroke-width="1.2" stroke-linejoin="round"/><path d="m6 9 8-3 4 3v5l-8 3-4-3V9Z" fill="rgba(0,0,0,.16)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="8.2" cy="10" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="8.6" r="1" fill="#fff" opacity=".9"/><circle cx="14.8" cy="13.4" r="1" fill="#fff" opacity=".9"/><circle cx="8.2" cy="14" r="1" fill="#fff" opacity=".9"/>`,
  rotor: `<path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.2 5.2l3.2 3.2M15.6 15.6l3.2 3.2M18.8 5.2l-3.2 3.2M8.4 15.6l-3.2 3.2" stroke="var(--c)" stroke-width="3.2" stroke-linecap="round"/><circle cx="12" cy="12" r="4.4" fill="var(--c)" stroke="rgba(0,0,0,.4)" stroke-width="1.3"/><circle cx="12" cy="12" r="1.8" fill="rgba(0,0,0,.4)"/>`,
  smart: `<path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z" fill="var(--c)" stroke="rgba(255,255,255,.55)" stroke-width="1.3"/><path d="M12 6 17 9v6l-5 3-5-3V9l5-3Z" fill="rgba(255,255,255,.2)" stroke="#b9e0ff" stroke-width="1.1"/><circle cx="12" cy="12" r="1.8" fill="#e5f5ff"/>`,
  frame: `<rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="4"/><rect x="4" y="4" width="16" height="16" rx="1.5" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M4 9h16M4 15h16M9 4v16M15 4v16" stroke="var(--c)" stroke-width="1.2" opacity=".6"/><rect x="8.5" y="8.5" width="7" height="7" fill="rgba(0,0,0,.3)"/>`,
};
const ITEM_SHAPE = {
  iron_ore: 'ore', copper_ore: 'ore', limestone: 'limestone', coal: 'coal',
  iron_ingot: 'ingot', copper_ingot: 'ingot', concrete: 'block', iron_plate: 'plate', iron_rod: 'rod',
  screw: 'screw', wire: 'wire', reinforced_plate: 'reinforced', rotor: 'rotor', smart_plating: 'smart', modular_frame: 'frame',
};
const FAB_ICONS = {
  drill: `<path d="M14.5 4.2c2.3.5 4.1 2.1 4.9 4.3l-2.4 1.1a4.6 4.6 0 0 0-3-3l.5-2.4Z"/><path d="m13.6 7.8 2.6 1.1-6.9 10.8-3.7-2.1L12.5 7l1.1.8Z"/><path d="m5.6 17.6 3.7 2.1M17 8.5l2.2-.5"/>`,
  miner_rig: TOOL_ICONS.miner,
  smelter_kit: TOOL_ICONS.smelter,
  belt_kit: TOOL_ICONS.conveyor,
  constructor_kit: TOOL_ICONS.constructor,
  power_kit: TOOL_ICONS.pole,
  assembler_kit: TOOL_ICONS.assembler,
};
export function itemIcon(item) {
  const col = ITEMS[item]?.color || '#aaa';
  return `<svg viewBox="0 0 24 24" aria-hidden="true" style="--c:${col}">${ITEM_SHAPES[ITEM_SHAPE[item] || 'ore']}</svg>`;
}
function costChips(cost) {
  return Object.entries(cost).map(([k, v]) => `<span class="cost-chip" title="${v} ${ITEMS[k].name}"><i class="cost-dot" style="--c:${ITEMS[k].color}"></i>${v}</span>`).join('');
}

const STATUS_INFO = {
  working: ['PROCESSING', 'working'],
  no_power: ['NO POWER', 'warn'],
  low_power: ['GRID OVERLOAD', 'warn'],
  no_input: ['WAITING FOR INPUT', ''],
  wrong_input: ['WRONG INGREDIENT', 'warn'],
  output_full: ['OUTPUT FULL', 'warn'],
  blocked: ['STALLED', 'warn'],
  idle: ['IDLE', ''],
  storage: ['BUFFERING', 'powered'],
  online: ['GRID ONLINE', 'powered'],
  hub: ['ORBITAL LINK ONLINE', 'powered'],
  no_recipe: ['NO RECIPE', 'warn'],
};
const STATUS_SHORT = {
  no_power: 'NO POWER', low_power: 'OVERLOAD', no_input: 'NO INPUT', wrong_input: 'WRONG ITEM',
  output_full: 'OUTPUT FULL', blocked: 'STALLED', working: '', idle: '', storage: '', online: '',
};
const LABEL_HEIGHT = { miner: 3.5, smelter: 4.95, constructor: 3.7, assembler: 4.2, storage: 3.35, pole: 6.45 };

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function pct(v) { return `${Math.round(clamp(v, 0, 1) * 100)}%`; }
function sumMap(map) { let t = 0; for (const k in map) t += map[k] || 0; return t; }
const NODE_COLOR = { iron_ore: '#7fdcff', copper_ore: '#ffa24d', limestone: '#ffe6a6', coal: '#ff8a3a' };
const WARN_SET = new Set(['no_power', 'low_power', 'wrong_input', 'output_full', 'blocked']);

/* ------------------------------------------------------------------ */
/*  UI class                                                           */
/* ------------------------------------------------------------------ */
export class UI {
  constructor({ game, audio }) {
    this.game = game;
    this.audio = audio;
    this.started = false;
    this.joy = { x: 0, y: 0, active: false, pointerId: null, cx: 0, cy: 0, r: 40 };
    this.sheet = null;
    this.victoryOpen = false;
    this.resetArmed = false;
    this.resetTimer = null;
    this.buildUi = $('#build-ui');
    this.toolDock = $('#tool-dock');
    this.recipeRow = $('#recipe-row');
    this.inspector = $('#inspector');
    this.inspBody = $('#insp-body');
    this.inspActions = $('#insp-actions');
    this.strip = $('#resource-strip');
    this.toasts = $('#toasts');
    this.labelLayer = $('#world-labels');
    this.selectedDevice = null;
    this.labelEls = new Map();
    this._ghostSig = '';
    this._recipeKey = '';
    this._bannerKey = '';
    this._inspSig = '';
    this._objKey = '';
    this._powerKey = '';
    this._worldText = new Map();
    this._stripPrev = {};
    this._bumpTimers = new Map();
    this._v = new THREE.Vector3();
    this._inspSig = '';
    this._inspFlows = null;
    this.onQualityChange = null;
    this.quality = 'high';
    this._mineHudKey = '';
    this._mineHudPct = -1;
    this._minePulseTimer = null;
  }

  init() {
    this.game.ui = this;
    this.buildStrip();
    this.buildToolDock();
    this.bind();
    this.refreshHud(true);
    this.syncBuildUi();
    this.updateWorldLabels();
    try {
      if (this.game.hasSave()) {
        const note = $('#start-foot');
        note.textContent = 'SAVE DETECTED · CONTINUING YOUR FACTORY';
        note.classList.add('saved');
      }
    } catch (e) { /* noop */ }
    window.addEventListener('resize', () => this.onResize());
    this.onResize();
  }

  onResize() {
    const el = $('#joystick');
    this.joy.r = Math.max(32, (el?.clientWidth || 112) * 0.35);
  }

  /* ------------------------------------------------------------------ */
  /*  Static bindings                                                    */
  /* ------------------------------------------------------------------ */
  bind() {
    $('#start-btn').addEventListener('click', () => this.startGame());
    $('#build-btn').addEventListener('click', () => {
      this.audio.unlock();
      this.game.enterBuild();
    });
    $('#jump-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.jumpPlayer();
    });
    // Hold MINE on touch or mouse; quick taps still finish one ore via auto-mine.
    const mineBtn = $('#mine-btn');
    const mineDown = (e) => {
      if (!this.started || this.isBlocked()) return;
      this.audio.unlock();
      e.preventDefault();
      try { mineBtn.setPointerCapture?.(e.pointerId); } catch (err) { /* noop */ }
      mineBtn.classList.add('active');
      this.game.beginMiningHold();
    };
    const mineUp = (e) => {
      mineBtn.classList.remove('active');
      this.game.endMiningHold();
      if (e && e.pointerId != null) { try { mineBtn.releasePointerCapture?.(e.pointerId); } catch (err) { /* noop */ } }
    };
    mineBtn.addEventListener('pointerdown', mineDown);
    mineBtn.addEventListener('pointerup', mineUp);
    mineBtn.addEventListener('pointercancel', mineUp);
    mineBtn.addEventListener('lostpointercapture', () => mineUp());
    mineBtn.addEventListener('contextmenu', (e) => e.preventDefault());
    $('#place-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.placeGhost();
    });
    $('#rotate-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.rotateGhost();
    });
    $('#build-exit-btn').addEventListener('click', () => {
      this.audio.unlock(); this.game.enterExplore();
    });
    $('#inventory-btn').addEventListener('click', () => { this.audio.unlock(); this.audio.play('click'); this.openSheet('inventory'); });
    $('#menu-btn').addEventListener('click', () => { this.audio.unlock(); this.audio.play('click'); this.openSheet('menu'); });

    // joystick
    const joyEl = $('#joystick'), knob = $('#joy-knob');
    const joyMove = (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      let dx = e.clientX - this.joy.cx, dy = e.clientY - this.joy.cy;
      const len = Math.hypot(dx, dy);
      if (len > this.joy.r) { dx = dx / len * this.joy.r; dy = dy / len * this.joy.r; }
      knob.style.transition = 'none';
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joy.x = dx / this.joy.r;
      this.joy.y = -dy / this.joy.r;
      e.preventDefault();
    };
    const joyEnd = (e) => {
      if (e.pointerId !== this.joy.pointerId) return;
      this.joy.pointerId = null; this.joy.x = 0; this.joy.y = 0; this.joy.active = false;
      joyEl.classList.remove('active');
      knob.style.transition = 'transform .14s cubic-bezier(.2,.8,.2,1)';
      knob.style.transform = 'translate(0px, 0px)';
    };
    joyEl.addEventListener('pointerdown', (e) => {
      if (!this.started || this.isBlocked()) return;
      if (this.joy.pointerId !== null) return;
      const rect = joyEl.getBoundingClientRect();
      this.joy.pointerId = e.pointerId;
      this.joy.cx = rect.left + rect.width / 2; this.joy.cy = rect.top + rect.height / 2;
      this.joy.r = Math.max(30, rect.width * 0.35);
      this.joy.active = true;
      joyEl.classList.add('active');
      try { joyEl.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      this.audio.unlock();
      joyMove(e);
      e.preventDefault();
    });
    joyEl.addEventListener('pointermove', joyMove);
    joyEl.addEventListener('pointerup', joyEnd);
    joyEl.addEventListener('pointercancel', joyEnd);
    joyEl.addEventListener('lostpointercapture', (e) => { if (e.pointerId === this.joy.pointerId) joyEnd(e); });

    // tool dock
    this.toolDock.addEventListener('click', (e) => {
      const card = e.target.closest('.tool-card'); if (!card) return;
      this.audio.unlock(); this.audio.play('click');
      this.game.selectTool(card.dataset.tool);
    });
    // recipe row (build bar)
    this.recipeRow.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-build-recipe]'); if (!btn) return;
      this.audio.unlock();
      this.game.setBuildRecipe(btn.dataset.type, btn.dataset.buildRecipe);
    });

    // inspector delegated
    this.inspector.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]'); if (!btn) return;
      const dev = this.selectedDevice; const action = btn.dataset.action;
      this.audio.unlock();
      if (action === 'close') { this.game.closeInspector(); return; }
      if (!dev) return;
      if (action === 'link') { this.audio.play('click'); this.game.beginLinkFrom(dev); }
      else if (action === 'demolish') { this.game.demolishDevice(dev); }
      else if (action === 'craft') { this.audio.play('click'); this.game.craftTool(btn.dataset.craft); this.refreshInspector(true); }
      else if (action === 'recipe') { this.game.setRecipe(dev, btn.dataset.recipe); this.refreshInspector(true); }
      else if (action === 'feed') {
        const amount = Number(btn.dataset.amount) || 1;
        this.game.feedMachine(dev, btn.dataset.item, amount);
        this.refreshInspector(true);
      }
    });

    // sheets
    document.querySelectorAll('.sheet-close').forEach(btn => btn.addEventListener('click', () => {
      this.audio.play('click'); this.closeSheet();
    }));
    for (const id of ['inventory-modal', 'menu-modal']) {
      const el = $('#' + id);
      el.addEventListener('pointerdown', (e) => { if (e.target === el) this.closeSheet(); });
    }
    $('#menu-resume').addEventListener('click', () => { this.audio.play('click'); this.closeSheet(); });
    $('#menu-save').addEventListener('click', () => {
      this.game.save(); this.audio.play('objective');
      const note = $('#menu-save-note'); note.textContent = 'SAVED ✓';
      window.setTimeout(() => { note.textContent = 'AUTOSAVE ON'; }, 1500);
    });
    $('#menu-sound').addEventListener('click', () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      $('#menu-sound-state').textContent = muted ? 'OFF' : 'ON';
      if (!muted) this.audio.play('click');
    });
    const qualityRow = $('#quality-row');
    qualityRow?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quality]'); if (!btn) return;
      this.audio.unlock(); this.audio.play('click');
      this.onQualityChange?.(btn.dataset.quality);
    });
    $('#menu-reset').addEventListener('click', () => {
      if (!this.resetArmed) {
        this.resetArmed = true;
        $('#menu-reset').classList.add('armed');
        $('#menu-reset-note').textContent = 'TAP AGAIN TO WIPE';
        this.audio.play('warn') || this.audio.play('error');
        clearTimeout(this.resetTimer);
        this.resetTimer = window.setTimeout(() => {
          this.resetArmed = false; $('#menu-reset').classList.remove('armed'); $('#menu-reset-note').textContent = 'TAP TWICE';
        }, 4000);
        return;
      }
      clearTimeout(this.resetTimer);
      this.game.resetGame();
    });

    // victory
    $('#victory-continue').addEventListener('click', () => { this.audio.play('click'); this.closeVictory(); });
  }

  /* ------------------------------------------------------------------ */
  /*  Start / mode                                                      */
  /* ------------------------------------------------------------------ */
  startGame() {
    if (this.started) return;
    this.audio.unlock();
    this.audio.play('open');
    this.started = true;
    this._mineHudKey = '';
    this._mineHudPct = -1;
    const app = $('#app');
    app.classList.add('started');
    const ss = $('#start-screen');
    ss.classList.add('leaving');
    window.setTimeout(() => { ss.style.display = 'none'; }, 560);
    this.game.start();
    this.audio.startAmbient?.();
    this.onModeChange('explore');
    this.refreshHud(true);
    this.syncBuildUi();
    this.updateWorldLabels();
    try { document.activeElement?.blur?.(); } catch (e) { /* noop */ }
    window.setTimeout(() => {
      if (!this.game.started) return;
      if (this.game.state.buildings.length === 0) {
        this.toast('WELCOME, PIONEER', 'Hold MINE beside a glowing blue iron node to gather ore — then tap the HUB to fabricate tools.', 'info', 5200);
      } else {
        this.toast('WELCOME BACK, PIONEER', 'Your factory is running. Tap BUILD to expand it.', 'info', 3600);
      }
    }, 700);
  }

  onModeChange(mode) {
    const app = $('#app');
    app.classList.toggle('build-mode', mode === 'build');
    app.classList.toggle('explore-mode', mode !== 'build');
    $('#joy-label').textContent = mode === 'build' ? 'PAN' : 'MOVE';
    $('#hint-bar').textContent = mode === 'build'
      ? 'STICK PAN · DRAG ORBIT · R ROTATE · F PLACE · ESC EXIT'
      : 'WASD MOVE · DRAG TO LOOK · SPACE JUMP · B BUILD';
    if (this.joy.active) { this.joy.x = 0; this.joy.y = 0; this.joy.active = false; this.joy.pointerId = null; $('#joystick').classList.remove('active'); $('#joy-knob').style.transform = 'translate(0px,0px)'; }
    this._ghostSig = '';
    this._bannerKey = '';
    this.syncBuildUi();
  }

  /* ------------------------------------------------------------------ */
  /*  Sheets / overlays                                                  */
  /* ------------------------------------------------------------------ */
  isBlocked() { return this.sheet !== null || this.victoryOpen; }

  openSheet(name) {
    this.closeVictory(true);
    this.sheet = name;
    const modal = $('#' + name + '-modal');
    if (!modal) return;
    $('#app').classList.add('sheet-open');
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    if (name === 'inventory') this.renderInventory();
    if (name === 'menu') {
      $('#menu-sound-state').textContent = this.audio.muted ? 'OFF' : 'ON';
      this.resetArmed = false; $('#menu-reset').classList.remove('armed'); $('#menu-reset-note').textContent = 'TAP TWICE';
      $('#menu-save-note').textContent = 'AUTOSAVE ON';
    }
    document.exitPointerLock?.();
  }

  closeSheet() {
    if (!this.sheet) return;
    const modal = $('#' + this.sheet + '-modal');
    if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
    this.sheet = null;
    $('#app').classList.remove('sheet-open');
    clearTimeout(this.resetTimer); this.resetArmed = false;
  }

  handleEscape() {
    if (this.victoryOpen) { this.closeVictory(); return true; }
    if (this.sheet) { this.closeSheet(); return true; }
    if (this.game.inspected) { this.game.closeInspector(); return true; }
    return false;
  }

  showVictory(stats) {
    this.closeSheet();
    this.victoryOpen = true;
    $('#victory-stats').innerHTML = `
      <div class="victory-stat"><b>${stats.placed}</b><span>Machines</span></div>
      <div class="victory-stat"><b>${stats.links}</b><span>Conveyors</span></div>
      <div class="victory-stat"><b>${stats.produced}</b><span>Parts made</span></div>
      <div class="victory-stat"><b>${stats.smart}</b><span>Smart Plating</span></div>`;
    const vm = $('#victory-modal');
    vm.classList.add('open'); vm.setAttribute('aria-hidden', 'false');
    $('#app').classList.add('modal-open');
    this.audio.play('delivery');
    window.setTimeout(() => { try { $('#victory-continue').focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 80);
  }

  closeVictory(silent = false) {
    if (!this.victoryOpen) return;
    this.victoryOpen = false;
    const vm = $('#victory-modal'); vm.classList.remove('open'); vm.setAttribute('aria-hidden', 'true');
    $('#app').classList.remove('modal-open');
    if (!silent) { /* keep playing */ }
  }

  celebrate() {
    const app = $('#app');
    app.classList.remove('celebrate'); void app.offsetWidth; app.classList.add('celebrate');
    window.setTimeout(() => app.classList.remove('celebrate'), 2400);
    this.spawnSparks(34);
  }

  spawnSparks(count = 24) {
    const colors = ['#ffb05e', '#ff7a1a', '#65dcff', '#7bf29a', '#fff2d6', '#ffc857'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('i');
      s.className = 'fx-spark';
      const x = 50 + (Math.random() - 0.5) * 46;
      s.style.setProperty('--x', `${x}vw`);
      s.style.setProperty('--y', `${4 + Math.random() * 16}vh`);
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 180}px`);
      s.style.setProperty('--dy', `${180 + Math.random() * 380}px`);
      s.style.setProperty('--d', `${1.5 + Math.random() * 1.4}s`);
      s.style.setProperty('--c', colors[i % colors.length]);
      s.style.animationDelay = `${Math.random() * 0.4}s`;
      app.appendChild(s);
      window.setTimeout(() => s.remove(), 3400);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Toasts                                                             */
  /* ------------------------------------------------------------------ */
  toast(title, text = '', type = 'info', duration = 2600) {
    if (!this.toasts) return;
    while (this.toasts.children.length >= 4) this.toasts.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="toast-mark"></span><div class="toast-body"><div class="toast-title"></div><div class="toast-text"></div></div>`;
    el.querySelector('.toast-title').textContent = title;
    const textEl = el.querySelector('.toast-text');
    if (text) textEl.textContent = text; else textEl.remove();
    this.toasts.appendChild(el);
    window.setTimeout(() => { el.classList.add('out'); window.setTimeout(() => el.remove(), 320); }, duration);
  }

  /* ------------------------------------------------------------------ */
  /*  Inventory                                                          */
  /* ------------------------------------------------------------------ */
  renderInventory() {
    const g = this.game, s = g.state;
    const grid = $('#inv-grid');
    grid.innerHTML = Object.keys(ITEMS).map(item => {
      const count = g.count(item);
      return `<div class="inv-item ${count === 0 ? 'zero' : ''}" title="${ITEMS[item].desc}">
        ${itemIcon(item)}
        <div><b>${ITEMS[item].name}</b><small>${ITEMS[item].desc}</small></div>
        <strong>${count}</strong>
      </div>`;
    }).join('');
    const produced = Object.values(s.stats.produced).reduce((a, b) => a + b, 0);
    const delivered = Object.values(s.hubDelivered).reduce((a, b) => a + b, 0);
    const draw = g.power?.draw || 0, cap = g.power?.capacity || 120;
    $('#inv-stats').innerHTML = `
      <div class="stat-box"><b>${s.buildings.length}</b><span>Machines built</span></div>
      <div class="stat-box"><b>${s.belts.length}</b><span>Conveyor links</span></div>
      <div class="stat-box"><b>${draw}<small style="font-size:13px;color:var(--muted)"> / ${cap} MW</small></b><span>Power grid draw</span></div>
      <div class="stat-box"><b>${produced}</b><span>Parts produced</span></div>
      <div class="stat-box"><b>${delivered}</b><span>Items shipped to HUB</span></div>
      <div class="stat-box"><b>${s.stats.link || s.stats.links || 0}</b><span>Conveyors installed</span></div>`;
    const hub = $('#inv-hub');
    const entries = Object.entries(s.hubDelivered).filter(([, v]) => v > 0);
    hub.innerHTML = entries.length
      ? entries.map(([k, v]) => `<span class="res-chip" style="--c:${ITEMS[k].color}">${itemIcon(k)}${ITEMS[k].name} <b>×${v}</b></span>`).join('')
      : `<span>No shipments yet. Link a machine to the HUB input dock to ship its output into orbit.</span>`;
  }

  /* ------------------------------------------------------------------ */
  /*  Graphics quality + hand-mining feedback                            */
  /* ------------------------------------------------------------------ */
  setQuality(level) {
    this.quality = level;
    document.querySelectorAll('#quality-row [data-quality]').forEach(btn => {
      const on = btn.dataset.quality === level;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const desc = $('#quality-desc');
    if (desc) desc.textContent = QUALITY_DESC[level] || '';
  }

  updateMiningHUD(m, aimNode, game) {
    const cross = $('#crosshair');
    if (!cross || !game) return;
    const exploring = game.mode !== 'build' && !game.ui?.isBlocked();
    const target = exploring ? (aimNode || m?.target || null) : null;
    const holding = !!(exploring && (game.mineHeld || m?.active));
    const active = !!(m?.active && target);
    const pct = active ? clamp((m.progress || 0) / Math.max(0.01, game.miningDuration(target)), 0, 1) : 0;
    const pctPct = Math.round(pct * 100);
    const stateKey = `${target ? target.id : ''}|${active ? 1 : 0}|${holding ? 1 : 0}`;
    const mineBtn = $('#mine-btn');
    if (stateKey !== this._mineHudKey) {
      this._mineHudKey = stateKey;
      cross.classList.toggle('target', !!target);
      cross.classList.toggle('mining', active);
      if (mineBtn) {
        mineBtn.classList.toggle('target', !!target);
        mineBtn.classList.toggle('active', holding);
        mineBtn.classList.toggle('ready', !!target && !active);
      }
      const sub = $('#mine-btn-sub');
      if (sub) sub.textContent = target ? (ITEMS[target.type]?.short || 'ORE').toUpperCase() : 'NEAR NODE';
    }
    if (pctPct !== this._mineHudPct) {
      this._mineHudPct = pctPct;
      const p = pct.toFixed(3);
      const ring = $('#crosshair-ring');
      if (ring) ring.style.setProperty('--p', p);
      mineBtn?.style.setProperty('--p', p);
    }
    const label = $('#crosshair-label');
    if (label) {
      const txt = target
        ? (active ? `MINING ${pctPct}%` : `${ITEMS[target.type]?.name?.toUpperCase() || 'ORE'} · ${(target.purity || '').toUpperCase()}`)
        : '';
      if (label._txt !== txt) {
        label._txt = txt;
        label.textContent = txt;
        label.classList.toggle('show', !!txt);
      }
    }
  }

  miningGain(item, amount, bonus = false) {
    const host = $('#app') || document.body;
    const el = document.createElement('div');
    el.className = `mine-gain${bonus ? ' bonus' : ''}`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 64}px`);
    el.innerHTML = `<b>+${amount}</b> ${ITEMS[item]?.name || item}${bonus ? ' <em>BONUS</em>' : ''}`;
    host.appendChild(el);
    window.setTimeout(() => el.remove(), 1250);
    const btn = $('#mine-btn');
    if (btn) { btn.classList.remove('yield'); void btn.offsetWidth; btn.classList.add('yield'); }
  }

  /* ------------------------------------------------------------------ */
  /*  Build bar                                                          */
  /* ------------------------------------------------------------------ */
  buildStrip() {
    this.strip.innerHTML = RESOURCE_STRIP.map(item => `
      <div class="res-chip" data-item="${item}" title="${ITEMS[item].name}">
        ${itemIcon(item)}<span class="res-name">${ITEMS[item].name}</span><span class="res-count">0</span>
      </div>`).join('');
  }

  buildToolDock() {
    const DEMOLISH_SPEC = { name: 'DEMOLISH', short: 'DEMOLISH', desc: 'Recycle a machine, belt or pole for a full material refund.', cost: {} };
    this.toolDock.innerHTML = TOOL_ORDER.map(tool => {
      const spec = SPECS[tool] || DEMOLISH_SPEC;
      let cost;
      if (tool === 'demolish') cost = `<span class="free">REFUND</span>`;
      else cost = costChips(spec.cost);
      return `<button class="tool-card" type="button" data-tool="${tool}" aria-label="${spec.name}" title="${spec.desc}">
        <svg class="tool-ico" viewBox="0 0 24 24" aria-hidden="true">${TOOL_ICONS[tool]}</svg>
        <span class="tool-name">${tool === 'constructor' ? 'CONSTR' : tool === 'conveyor' ? 'BELT' : tool === 'demolish' ? 'DEMOLISH' : spec.short}</span>
        <span class="tool-cost">${cost}</span>
      </button>`;
    }).join('');
  }

  syncRecipeRow(tool) {
    const s = this.game.state;
    let key = tool, html = '';
    const pills = (type, recipes, activeId) => {
      key += ':' + activeId;
      return `<span class="recipe-label">RECIPE</span>` + recipes.map(r =>
        `<button class="recipe-pill ${r.id === activeId ? 'active' : ''}" type="button" data-build-recipe="${r.id}" data-type="${type}">${r.name} <small>${r.blurb}</small></button>`
      ).join('');
    };
    if (tool === 'constructor') html = pills('constructor', CONSTRUCTOR_RECIPES, s.recipeSel.constructor);
    else if (tool === 'assembler') html = pills('assembler', ASSEMBLER_RECIPES, s.recipeSel.assembler);
    else if (tool === 'smelter') html = `<span class="recipe-auto"><b>AUTO RECIPE</b> Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</span>`;
    if (key !== this._recipeKey) {
      this._recipeKey = key;
      this.recipeRow.innerHTML = html;
      const scroll = this.recipeRow.scrollLeft;
      this.recipeRow.classList.toggle('hidden', !html);
      const active = this.recipeRow.querySelector('.recipe-pill.active');
      if (active && this.game.mode === 'build') {
        // keep selected pill visible without jarring scroll on every update
        const pr = active.getBoundingClientRect(), rr = this.recipeRow.getBoundingClientRect();
        if (pr.left < rr.left + 8 || pr.right > rr.right - 8) active.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
      this.recipeRow.scrollLeft = scroll;
    }
  }

  syncBuildUi() {
    if (!this.game) return;
    const g = this.game, s = g.state;
    const app = $('#app');
    const tool = s.tool || 'miner';
    app.dataset.tool = tool;
    // tool cards
    for (const card of this.toolDock.querySelectorAll('.tool-card')) {
      const t = card.dataset.tool;
      const unlocked = g.isToolUnlocked(t);
      card.classList.toggle('selected', g.mode === 'build' && t === tool);
      card.classList.toggle('locked', !unlocked);
      card.classList.toggle('unaffordable', unlocked && t !== 'demolish' && !g.canAfford(SPECS[t].cost));
      card.setAttribute('aria-disabled', unlocked ? 'false' : 'true');
    }
    // Bring the active tool into view when it was chosen from outside the dock (e.g. inspector LINK OUTPUT).
    if (g.mode === 'build') {
      if (this._shownTool !== tool) {
        this._shownTool = tool;
        const sel = this.toolDock.querySelector('.tool-card.selected');
        if (sel) {
          const dr = this.toolDock.getBoundingClientRect(), cr = sel.getBoundingClientRect();
          if (cr.left < dr.left + 8 || cr.right > dr.right - 8) {
            const target = this.toolDock.scrollLeft + (cr.left - dr.left) - (dr.width - cr.width) / 2;
            this.toolDock.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
          }
        }
      }
    } else {
      this._shownTool = null;
    }
    // recipe row
    if (g.mode === 'build') this.syncRecipeRow(tool);
    // actions / banner
    const isPlacement = tool !== 'conveyor' && tool !== 'demolish';
    const actions = $('#build-actions');
    actions.classList.toggle('only-exit', !isPlacement);
    const spec = SPECS[tool];
    let tag = 'BUILD MODE', title = spec?.name || '', hint = spec?.desc || '';
    if (tool === 'conveyor') {
      tag = 'CONVEYOR BELT · 2 IRON PLATES / LINK';
      if (g.linkSource) {
        const src = g.linkSource;
        title = `LINK FROM ${SPECS[src.type].short}`;
        hint = `Tap the destination for ${g.outputTypesFor(src).slice(0, 3).map(k => ITEMS[k].name).join(' / ')} — or tap HUB to ship. Tap ${SPECS[src.type].short} again to cancel.`;
      } else {
        title = 'SELECT A SOURCE MACHINE';
        hint = 'Tap the machine that produces the item you want to move. Then tap the destination.';
      }
    } else if (tool === 'demolish') {
      tag = 'DEMOLISH TOOL';
      title = 'RECYCLE STRUCTURES';
      hint = 'Tap a machine, conveyor or pole to remove it. Full material refund. The HUB is locked.';
    }
    const key = `${tool}|${tag}|${title}|${hint}`;
    if (key !== this._bannerKey) {
      this._bannerKey = key;
      $('#build-tag').textContent = tag;
      $('#build-title').textContent = title;
      $('#build-hint').textContent = hint;
    }
    // link selection ring label etc.
    if (g.mode === 'build' && isPlacement) {
      this.syncGhostFeedback();
    } else {
      $('#reticle-reason').classList.remove('show');
    }
    // build button pulse / lock state
    const buildBtn = $('#build-btn');
    if (buildBtn && g.started) {
      const locked = !g.hasUnlockedPlacement();
      buildBtn.classList.toggle('locked', locked);
      buildBtn.classList.toggle('pulse', !locked && s.buildings.length === 0);
    }
  }

  syncGhostFeedback() {
    const g = this.game;
    const plan = g.ghostPlan;
    const ret = $('#build-reticle'), reason = $('#reticle-reason'), btn = $('#place-btn');
    if (!plan) { ret.className = ''; reason.classList.remove('show'); btn.classList.remove('invalid'); return; }
    ret.className = plan.valid ? 'valid' : 'invalid';
    btn.classList.toggle('invalid', !plan.valid);
    if (!plan.valid && plan.reason) {
      if (reason.textContent !== plan.reason) reason.textContent = plan.reason;
      reason.classList.add('show');
    } else {
      reason.classList.remove('show');
    }
    const spec = SPECS[plan.type];
    const hintEl = $('#build-hint');
    const hint = plan.valid ? spec.desc : plan.reason;
    if (hintEl.textContent !== hint) hintEl.textContent = hint;
  }

  onGhostUpdate(plan) {
    if (!plan) { if (this._ghostSig !== '') { this._ghostSig = ''; this.syncGhostFeedback(); } return; }
    const sig = `${plan.type}|${plan.valid}|${plan.reason}`;
    if (sig === this._ghostSig) return;
    this._ghostSig = sig;
    this.syncGhostFeedback();
  }

  pulseGhostButton(which) {
    const id = which === 'rotate' ? '#rotate-btn' : '#place-btn';
    const el = $(id); if (!el) return;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  shakePlaceButton() {
    const el = $('#place-btn'); if (!el) return;
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  }

  pulseBuild() {
    const el = $('#build-btn'); if (!el) return;
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  /* ------------------------------------------------------------------ */
  /*  HUD                                                                */
  /* ------------------------------------------------------------------ */
  refreshHud(force = false) {
    const g = this.game; if (!g.state) return;
    this.refreshStrip(force);
    this.refreshObjective();
    this.refreshPower();
    // affordability + unlock classes (without rebuilding recipe)
    for (const card of this.toolDock.querySelectorAll('.tool-card')) {
      const t = card.dataset.tool;
      const unlocked = g.isToolUnlocked(t);
      card.classList.toggle('locked', !unlocked);
      card.classList.toggle('unaffordable', unlocked && t !== 'demolish' && !g.canAfford(SPECS[t].cost));
      card.classList.toggle('selected', g.mode === 'build' && t === g.state.tool);
    }
    const buildBtn = $('#build-btn');
    if (buildBtn && g.started) {
      const locked = !g.hasUnlockedPlacement();
      buildBtn.classList.toggle('locked', locked);
      buildBtn.classList.toggle('pulse', !locked && g.state.buildings.length === 0);
    }
    // inventory button badge when milestone newly available? keep simple: pulse button when sheet closed and unshipped items exist
    const invBtn = $('#inventory-btn');
    if (invBtn) invBtn.classList.toggle('bump', false);
  }

  refreshStrip(force = false) {
    const g = this.game;
    for (const chip of this.strip.querySelectorAll('.res-chip')) {
      const item = chip.dataset.item; const val = g.count(item);
      const countEl = chip.querySelector('.res-count');
      if (countEl.textContent !== String(val)) countEl.textContent = val;
      chip.classList.toggle('zero', val === 0);
      if (!force && this._stripPrev[item] !== undefined && this._stripPrev[item] !== val) this.bumpChip(item);
      this._stripPrev[item] = val;
    }
  }

  bumpChip(item) {
    const chip = this.strip.querySelector(`.res-chip[data-item="${item}"]`); if (!chip) return;
    chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump');
    clearTimeout(this._bumpTimers.get(item));
    this._bumpTimers.set(item, window.setTimeout(() => chip.classList.remove('bump'), 420));
  }

  pulseResource(item) {
    if (!RESOURCE_STRIP.includes(item)) return;
    const chip = this.strip.querySelector(`.res-chip[data-item="${item}"]`); if (!chip) return;
    const val = this.game.count(item);
    const countEl = chip.querySelector('.res-count');
    if (countEl.textContent !== String(val)) countEl.textContent = val;
    chip.classList.toggle('zero', val === 0);
    this._stripPrev[item] = val;
    this.bumpChip(item);
  }

  refreshObjective() {
    const g = this.game, s = g.state;
    const step = $('#obj-step'), tag = $('#obj-tag'), title = $('#obj-title'), desc = $('#obj-desc'), fill = $('#obj-bar-fill'), count = $('#obj-count');
    let key, stepTxt, tagTxt, titleTxt, descTxt, countTxt, width;
    if (s.freeplay || s.stage >= STAGES.length) {
      key = 'freeplay';
      stepTxt = 'FREE PLAY MODE'; tagTxt = 'PHASE I DONE'; titleTxt = 'FACTORY ONLINE';
      descTxt = 'Orbital shipment launched. Keep expanding your factory — build, link and optimize at your own pace.';
      countTxt = 'DONE'; width = 100;
    } else {
      const st = STAGES[s.stage];
      const prog = st.progress(s);
      key = `s${s.stage}:${Math.min(prog, st.target)}:${st.target}`;
      stepTxt = `OBJECTIVE ${s.stage + 1}/${STAGES.length}`;
      tagTxt = s.stage === STAGES.length - 1 ? 'FINAL STEP' : `PHASE I · ${s.stage + 1}/${STAGES.length}`;
      titleTxt = st.title; descTxt = st.desc;
      countTxt = `${Math.min(prog, st.target)} / ${st.target}`;
      width = Math.round(clamp(prog / st.target, 0, 1) * 100);
    }
    if (key !== this._objKey) {
      this._objKey = key;
      step.textContent = stepTxt; tag.textContent = tagTxt; title.textContent = titleTxt; desc.textContent = descTxt; count.textContent = countTxt;
      fill.style.width = width + '%';
    }
  }

  flashObjective() {
    const el = $('#objective-card'); if (!el) return;
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  refreshPower() {
    const g = this.game, p = g.power; if (!p) return;
    const chip = $('#power-chip'), txt = $('#power-text');
    const draw = Math.round(p.draw), req = Math.round(p.requested || p.draw), cap = p.capacity;
    let key = `${draw}:${req}:${cap}:${p.overloaded}:${p.consumers.filter(b => !b._powerSource).length}`;
    if (key === this._powerKey) return;
    this._powerKey = key;
    const off = p.consumers.filter(b => !b._powerSource).length;
    txt.textContent = `${draw}/${cap} MW`;
    chip.classList.toggle('low', p.overloaded || req > cap);
    chip.classList.toggle('unpowered', !p.overloaded && off > 0);
    chip.title = `Power grid: ${draw} MW used of ${cap} MW · ${off ? off + ' machine(s) out of range — place Power Poles' : 'All machines connected'}`;
  }

  /* ------------------------------------------------------------------ */
  /*  Structure inspector                                                */
  /* ------------------------------------------------------------------ */
  openInspector(device) {
    if (!device) return;
    this.selectedDevice = device;
    this._inspSig = '';
    this._inspFlows = null;
    $('#app').classList.add('inspector-open');
    this.refreshInspector(true);
  }

  closeInspector() {
    this.selectedDevice = null;
    this._inspSig = '';
    this._inspFlows = null;
    $('#app').classList.remove('inspector-open');
    if (this.inspBody) this.inspBody.innerHTML = '';
    if (this.inspActions) this.inspActions.innerHTML = '';
  }

  _bufferRow(item, count, feed = false) {
    const g = this.game;
    let btns = '';
    if (feed) {
      const off = g.count(item) <= 0 ? ' disabled' : '';
      btns = `<button class="feed-btn" type="button" data-action="feed" data-item="${item}" data-amount="1"${off}>+1</button>` +
        `<button class="feed-btn more" type="button" data-action="feed" data-item="${item}" data-amount="5"${off}>+5</button>`;
    }
    return `<div class="buffer-row" data-buffer-item="${item}">${itemIcon(item)}<span class="buffer-name">${ITEMS[item].name}</span><span class="buffer-count">${count}</span>${btns}</div>`;
  }

  _inspSignature(dev) {
    const g = this.game, s = g.state;
    let sig = `${dev.id}|${dev.type}`;
    if (dev.type === 'constructor' || dev.type === 'assembler') sig += `|${dev.recipeId || ''}`;
    if (dev.type === 'storage') sig += `|${Object.keys(dev.output || {}).filter(k => dev.output[k] > 0).sort().join(',')}`;
    if (dev.type === 'hub') sig += `|${Object.keys(s.hubDelivered).filter(k => s.hubDelivered[k] > 0).sort().join(',')}|${s.freeplay ? 1 : 0}`;
    return sig;
  }

  _buildInspectorBody(dev) {
    const g = this.game, s = g.state, type = dev.type;
    if (type === 'hub') {
      const delivered = s.hubDelivered.smart_plating || 0;
      const rows = Object.entries(s.hubDelivered).filter(([, v]) => v > 0)
        .map(([k, v]) => this._bufferRow(k, v)).join('');
      const fab = TOOL_RECIPES.map(r => {
        const done = !!s.crafted?.[r.id];
        const afford = g.canAfford(r.cost);
        const costs = Object.entries(r.cost).map(([k, v]) =>
          `<span class="fab-cost ${g.count(k) < v ? 'short' : ''}" data-fab-cost="${k}" data-need="${v}">${itemIcon(k)}${v}</span>`
        ).join('');
        return `<div class="fab-card ${done ? 'done' : ''} ${!done && !afford ? 'unaffordable' : ''}" data-fab="${r.id}">
          <span class="fab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${FAB_ICONS[r.id] || TOOL_ICONS.miner}</svg></span>
          <div class="fab-main">
            <div class="fab-name">${r.name}${done ? '<span class="fab-done">✓ ONLINE</span>' : ''}</div>
            <div class="fab-desc">${r.desc}</div>
            <div class="fab-costs">${costs}</div>
          </div>
          ${done ? '' : `<button class="fab-btn ${afford ? '' : 'unaffordable'}" type="button" data-action="craft" data-craft="${r.id}">${afford ? 'FABRICATE' : 'NEED PARTS'}</button>`}
        </div>`;
      }).join('');
      return `
        <div class="insp-section-title">HUB FABRICATOR</div>
        <div class="fab-list">${fab}</div>
        <div class="insp-section-title">PHASE I SHIPMENT</div>
        <div class="ship-target"><span data-ship-count>${delivered}</span><small> Smart Plating shipped</small></div>
        <div class="insp-progress" data-ship-prog><i style="width:${Math.min(100, delivered / STAGES[STAGES.length - 1].target * 100)}%"></i></div>
        <div class="insp-note" data-ship-note></div>
        <div class="insp-section-title">HUB DELIVERIES</div>
        <div data-buffer-group="hub">${rows || '<div class="buffer-empty">No shipments yet. Link a producing machine to the HUB input dock on its south side.</div>'}</div>
        <div class="insp-section-title">ORBITAL GRID</div>
        <div class="insp-note"><b>120 MW</b> capacity · <b>17 m</b> power reach. Power Poles extend the grid by 13 m each and chain together.</div>
        <div class="insp-section-title">CONVEYOR FLOWS</div>
        <div class="insp-flows" data-flows></div>`;
    }
    if (type === 'pole') {
      return `
        <div class="insp-section-title">GRID RELAY</div>
        <div class="insp-note" data-pole-note></div>
        <div class="insp-section-title">GRID STATUS</div>
        <div class="insp-note" data-pole-grid></div>`;
    }

    let html = '';
    let rec = null;
    if (type === 'constructor' || type === 'assembler') {
      rec = recipeById(type, dev.recipeId) || (type === 'constructor' ? CONSTRUCTOR_RECIPES[0] : ASSEMBLER_RECIPES[0]);
      const list = type === 'constructor' ? CONSTRUCTOR_RECIPES : ASSEMBLER_RECIPES;
      html += `<div class="insp-section-title">RECIPE</div><div class="recipe-chips">` +
        list.map(r => `<button class="recipe-chip ${r.id === dev.recipeId ? 'active' : ''}" type="button" data-action="recipe" data-recipe="${r.id}">${r.name}<small>${r.blurb || ''}</small></button>`).join('') +
        `</div>`;
    } else if (type === 'smelter') {
      html += `<div class="insp-section-title">AUTO RECIPE</div>
        <div class="insp-note" style="margin-top:0">Accepts any raw ore and smelts it automatically:<br><b>Iron Ore → Iron Ingot · Copper Ore → Copper Ingot · Limestone → Concrete</b></div>`;
    }

    if (type === 'miner') {
      const node = g.nodeById(dev.nodeId);
      html += `<div class="insp-section-title">EXTRACTION</div>
        <div class="insp-note" style="margin-top:0">${node
          ? `Mining <b>${ITEMS[node.type].name}</b> from a <b>${node.purity}</b> node. One ore every 1.9 s at 5 MW.`
          : 'No resource node assigned. Recycle the Miner and place it on a glowing resource node.'}</div>`;
    }

    let feedTypes = [];
    if (type === 'smelter') feedTypes = ['iron_ore', 'copper_ore', 'limestone'];
    else if (rec) feedTypes = Object.keys(rec.in);
    if (feedTypes.length) {
      html += `<div class="insp-section-title">INPUT BUFFER</div><div data-buffer-group="inputs">` +
        feedTypes.map(it => this._bufferRow(it, dev.inputs[it] || 0, true)).join('') +
        `</div><div class="insp-note">Tap +1 / +5 to load from your pack. Buffer limit ${INPUT_CAP_TOTAL} items.</div>`;
    }

    if (type === 'storage') {
      const keys = Object.keys(dev.output || {}).filter(k => (dev.output[k] || 0) > 0 && ITEMS[k]);
      html += `<div class="insp-section-title">STORED ITEMS</div><div data-buffer-group="storage">` +
        (keys.length ? keys.map(k => this._bufferRow(k, dev.output[k])).join('') : '<div class="buffer-empty">Empty. Link a conveyor into STORAGE to buffer items, or use it as a pass-through.</div>') +
        `</div><div class="insp-note">Pass-through buffer · capacity ${STORAGE_CAP} items. Works without power.</div>`;
    } else {
      let outTypes = [];
      if (type === 'miner') {
        const node = g.nodeById(dev.nodeId);
        outTypes = node ? [node.type] : [];
      } else if (type === 'smelter') outTypes = SMELTER_RECIPES.map(r => Object.keys(r.out)[0]);
      else if (rec) outTypes = Object.keys(rec.out);
      html += `<div class="insp-section-title">OUTPUT BUFFER</div><div data-buffer-group="outputs">` +
        (outTypes.length ? outTypes.map(it => this._bufferRow(it, dev.output[it] || 0)).join('') : '<div class="buffer-empty">No output item.</div>') +
        `</div>`;
    }

    if (type !== 'storage') {
      html += `<div class="insp-section-title">PRODUCTION</div>
        <div class="insp-progress" data-prog><i></i></div>
        <div class="insp-note" data-note="prog"></div>`;
    }

    html += `<div class="insp-section-title">CONVEYOR FLOWS</div><div class="insp-flows" data-flows></div>`;
    return html;
  }

  _buildInspectorActions(dev) {
    if (dev.id === 'hub') return '';
    const spec = SPECS[dev.type];
    let html = '';
    if (spec?.output) {
      html += `<button class="insp-btn primary" type="button" data-action="link"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M7.5 10.5 5 13a3.5 3.5 0 0 0 5 5l2.5-2.5"/><path d="M16.5 13.5 19 11a3.5 3.5 0 0 0-5-5l-2.5 2.5"/></svg>LINK OUTPUT</button>`;
    }
    html += `<button class="insp-btn danger" type="button" data-action="demolish"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9.5 7V4h5v3M6 7l1 13h10l1-13M10 11v5.5M14 11v5.5"/></svg>RECYCLE</button>`;
    return html;
  }

  refreshInspector(force = false) {
    const dev = this.selectedDevice;
    if (!dev) return;
    const g = this.game, s = g.state;
    if (dev.id !== 'hub' && g.machineById(dev.id) !== dev) { this.closeInspector(); return; }

    const sig = this._inspSignature(dev);
    if (force || sig !== this._inspSig) {
      this._inspSig = sig;
      const kickers = { hub: 'ORBITAL INFRASTRUCTURE', pole: 'POWER GRID', storage: 'LOGISTICS' };
      $('#insp-kicker').textContent = kickers[dev.type] || 'PRODUCTION STRUCTURE';
      $('#insp-title').textContent = dev.type === 'hub' ? 'HUB ELEVATOR' : SPECS[dev.type].name;
      const scroll = force ? 0 : this.inspBody.scrollTop;
      this.inspBody.innerHTML = this._buildInspectorBody(dev);
      this.inspActions.innerHTML = this._buildInspectorActions(dev);
      this.inspBody.scrollTop = scroll;
      this._inspFlows = null;
    }

    const info = STATUS_INFO[dev.status] || ['IDLE', ''];
    const dot = $('#insp-status-dot');
    dot.className = info[1] || '';
    const stEl = $('#insp-status');
    if (stEl.textContent !== info[0]) stEl.textContent = info[0];
    const p = g.power || { draw: 0, capacity: 120, consumers: [] };
    let powerTxt;
    if (dev.type === 'hub') powerTxt = `GRID ${Math.round(p.draw)} / ${p.capacity} MW`;
    else if (dev.type === 'storage') powerTxt = 'NO POWER NEEDED';
    else if (dev.type === 'pole') powerTxt = dev.powered ? 'RELAY ONLINE' : 'OUT OF RANGE';
    else powerTxt = dev.powered ? `${dev.power} MW` : `OFFLINE · ${dev.power} MW`;
    const pwEl = $('#insp-power');
    if (pwEl.textContent !== powerTxt) pwEl.textContent = powerTxt;

    // Buffers
    const inputsTotal = sumMap(dev.inputs || {});
    this.inspBody.querySelectorAll('[data-buffer-group="inputs"] [data-buffer-item]').forEach(row => {
      const item = row.dataset.bufferItem;
      const cnt = dev.inputs[item] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
      const full = cnt >= INPUT_CAP_PER_ITEM || inputsTotal >= INPUT_CAP_TOTAL;
      const has = g.count(item) > 0;
      row.querySelectorAll('.feed-btn').forEach(btn => { btn.disabled = full || !has; });
    });
    this.inspBody.querySelectorAll('[data-buffer-group="outputs"] [data-buffer-item]').forEach(row => {
      const cnt = dev.output[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });
    this.inspBody.querySelectorAll('[data-buffer-group="storage"] [data-buffer-item]').forEach(row => {
      const cnt = dev.output[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });
    this.inspBody.querySelectorAll('[data-buffer-group="hub"] [data-buffer-item]').forEach(row => {
      const cnt = s.hubDelivered[row.dataset.bufferItem] || 0;
      const cEl = row.querySelector('.buffer-count');
      if (cEl.textContent !== String(cnt)) cEl.textContent = cnt;
    });

    if (dev.type === 'hub') {
      this.inspBody.querySelectorAll('[data-fab]').forEach(card => {
        const id = card.dataset.fab;
        const rec = toolRecipeById(id);
        if (!rec) return;
        const done = !!s.crafted?.[id];
        const afford = g.canAfford(rec.cost);
        card.classList.toggle('done', done);
        card.classList.toggle('unaffordable', !done && !afford);
        card.querySelectorAll('[data-fab-cost]').forEach(costEl => {
          costEl.classList.toggle('short', g.count(costEl.dataset.fabCost) < Number(costEl.dataset.need));
        });
        const btn = card.querySelector('.fab-btn');
        if (btn) {
          btn.classList.toggle('unaffordable', !afford);
          const label = afford ? 'FABRICATE' : 'NEED PARTS';
          if (btn.textContent !== label) btn.textContent = label;
        }
      });
      const target = STAGES[STAGES.length - 1].target;
      const delivered = s.hubDelivered.smart_plating || 0;
      const countEl = this.inspBody.querySelector('[data-ship-count]');
      if (countEl) countEl.textContent = delivered;
      const bar = this.inspBody.querySelector('[data-ship-prog] i');
      if (bar) bar.style.width = `${Math.min(100, delivered / target * 100)}%`;
      const note = this.inspBody.querySelector('[data-ship-note]');
      if (note) {
        const remaining = Math.max(0, target - delivered);
        let txt;
        if (s.freeplay) txt = 'Phase I complete. Keep shipping parts to orbit — the elevator is running at full strength.';
        else if (remaining > 0) txt = `Link an output machine to the HUB input dock on its south side. ${remaining} more Smart Plating needed to complete Phase I.`;
        else txt = 'Smart Plating received. Orbital insertion in progress…';
        if (note.textContent !== txt) note.textContent = txt;
      }
    }

    if (dev.type === 'pole') {
      const note = this.inspBody.querySelector('[data-pole-note]');
      if (note) {
        const txt = dev.powered
          ? 'ONLINE — extending the HUB power grid by 13 m. Chain poles within 13 m of each other.'
          : 'OFFLINE — move within 13 m of a powered pole or 17 m of the HUB to join the grid.';
        if (note.textContent !== txt) note.textContent = txt;
      }
      const grid = this.inspBody.querySelector('[data-pole-grid]');
      if (grid) {
        const connected = p.consumers.filter(b => b._powerSource).length;
        const txt = `${Math.round(p.draw)} / ${p.capacity} MW drawn · ${connected} / ${p.consumers.length} machines connected.`;
        if (grid.textContent !== txt) grid.textContent = txt;
      }
    }

    // Production progress + status note
    const progEl = this.inspBody.querySelector('[data-prog]');
    if (progEl) {
      const bar = progEl.querySelector('i');
      const note = this.inspBody.querySelector('[data-note="prog"]');
      let frac = 0, text = '';
      if (dev.type === 'miner') {
        const node = g.nodeById(dev.nodeId);
        frac = clamp((dev.progress || 0) / 1.9, 0, 1);
        if (dev.status === 'no_power' || dev.status === 'low_power') text = 'No power — stay within 17 m of the HUB or place a powered Power Pole nearby.';
        else if (dev.status === 'output_full') text = 'Output buffer full — connect a conveyor to keep the Miner running.';
        else if (!node) text = 'No resource node assigned. Recycle the Miner and place it on a glowing resource node.';
        else text = `Mining ${ITEMS[node.type].name} · ${node.purity} node · next ore in ${Math.max(0, 1.9 - (dev.progress || 0)).toFixed(1)} s`;
      } else {
        let rec = null;
        if (dev.type === 'smelter') rec = dev.crafting ? recipeById('smelter', dev.recipeId) : (displayRecipe(dev) || SMELTER_RECIPES[0]);
        else rec = recipeById(dev.type, dev.recipeId);
        if (rec) {
          frac = dev.crafting ? clamp((dev.progress || 0) / rec.time, 0, 1) : 0;
          const inTxt = Object.entries(rec.in).map(([k, v]) => `${v} ${ITEMS[k]?.name || k}`).join(' + ');
          const outTxt = Object.entries(rec.out).map(([k, v]) => `${v} ${ITEMS[k]?.name || k}`).join(' + ');
          if (dev.status === 'no_power' || dev.status === 'low_power') text = 'No power — connect within 17 m of the HUB or 13 m of a powered Power Pole.';
          else if (dev.status === 'output_full') text = 'Output buffer full — link a conveyor or clear space in the output buffer.';
          else if (dev.crafting) text = `${rec.name}: ${inTxt} → ${outTxt} · ${Math.round(frac * 100)}%`;
          else if (dev.status === 'wrong_input') text = dev.type === 'smelter'
            ? 'Holding ore that cannot be smelted right now — check the input buffer.'
            : `${rec.name} needs ${inTxt}. Feed it by hand below or link a conveyor.`;
          else text = dev.type === 'smelter'
            ? 'Auto-smelts Iron Ore, Copper Ore or Limestone. Feed the input buffer or link a conveyor.'
            : `${rec.name} needs ${inTxt} → ${outTxt}. Feed it by hand below or link a conveyor.`;
        }
      }
      if (bar) bar.style.width = `${(frac * 100).toFixed(1)}%`;
      if (note && note.textContent !== text) note.textContent = text;
    }

    // Conveyor flows
    const flowsEl = this.inspBody.querySelector('[data-flows]');
    if (flowsEl) {
      const outs = g.state.belts.filter(b => b.sourceId === dev.id);
      const ins = g.state.belts.filter(b => b.targetId === dev.id);
      let html = '';
      for (const b of outs) {
        const t = g.machineById(b.targetId);
        html += `<span><b>OUT →</b> ${t ? (t.id === 'hub' ? 'HUB' : SPECS[t.type].short) : '—'}${b.items.length ? ` · ${b.items.length} on belt` : ''}</span>`;
      }
      for (const b of ins) {
        const src = g.machineById(b.sourceId);
        html += `<span><b>IN ←</b> ${src ? SPECS[src.type].short : '—'}${b.items.length ? ` · ${b.items.length} on belt` : ''}</span>`;
      }
      if (!html) html = '<span>No conveyor links yet.</span>';
      if (html !== this._inspFlows) { this._inspFlows = html; flowsEl.innerHTML = html; }
    }
  }

  /* ------------------------------------------------------------------ */
  /*  World labels                                                       */
  /* ------------------------------------------------------------------ */
  _ensureLabel(key, className) {
    let el = this.labelEls.get(key);
    if (!el) {
      el = document.createElement('div');
      el.className = `world-label ${className}`;
      el.innerHTML = '<span class="wl-pill"><i class="wl-dot"></i><span class="wl-name"></span><span class="wl-sub"></span><span class="wl-status"></span></span>';
      el.style.display = 'none';
      el._sig = '';
      this.labelLayer.appendChild(el);
      this.labelEls.set(key, el);
    }
    return el;
  }

  _setLabelText(el, name, sub, status, color) {
    const sig = `${name}|${sub}|${status}|${color || ''}`;
    if (el._sig === sig) return;
    el._sig = sig;
    el._w = 0; el._h = 0;
    el.querySelector('.wl-name').textContent = name;
    const subEl = el.querySelector('.wl-sub');
    subEl.textContent = sub || '';
    subEl.style.display = sub ? '' : 'none';
    const stEl = el.querySelector('.wl-status');
    stEl.textContent = status || '';
    stEl.style.display = status ? '' : 'none';
    if (color) el.style.setProperty('--c', color);
  }

  _placeLabel(el, x, y, z, W, H) {
    const cam = this.camera;
    if (!cam) { el.style.display = 'none'; return; }
    const dx = x - cam.position.x, dy = y - cam.position.y, dz = z - cam.position.z;
    if (dx * dx + dy * dy + dz * dz > 55 * 55) { el.style.display = 'none'; return; }
    const v = this._v;
    v.set(x, y, z);
    v.project(cam);
    if (v.z < -1 || v.z > 1 || v.x < -1.15 || v.x > 1.15 || v.y < -1.15 || v.y > 1.15) { el.style.display = 'none'; return; }
    const sx = (v.x * 0.5 + 0.5) * W;
    const sy = (-v.y * 0.5 + 0.5) * H;
    // Measure once per content change so labels never render half-clipped at an edge.
    if (el.style.display !== 'inline-flex') el.style.display = 'inline-flex';
    if (!el._w) { el._w = el.offsetWidth || 110; el._h = el.offsetHeight || 24; }
    if (sx - el._w * 0.5 < 4 || sx + el._w * 0.5 > W - 4 || sy > H - 4 || sy - el._h < 4) {
      el.style.display = 'none';
      return;
    }
    el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
  }

  updateWorldLabels() {
    const g = this.game;
    if (!this.labelLayer) return;
    const show = g.started && this.camera && !this.sheet && !this.victoryOpen;
    if (!show) {
      for (const el of this.labelEls.values()) if (el.style.display !== 'none') el.style.display = 'none';
      return;
    }
    const W = window.innerWidth, H = window.innerHeight;
    const seen = new Set();
    const targetNodeId = g.mode === 'build' && g.ghostPlan?.node ? g.ghostPlan.node.id : null;

    for (const n of g.world.nodes) {
      const key = `node:${n.id}`;
      seen.add(key);
      const el = this._ensureLabel(key, 'node');
      if (g.nodeOccupied(n)) { if (el.style.display !== 'none') el.style.display = 'none'; continue; }
      const item = ITEMS[n.type];
      if (!item) continue;
      this._setLabelText(el, item.name.toUpperCase(), (n.purity || '').toUpperCase(), '', NODE_COLOR[n.type] || item.color);
      el.classList.toggle('target', n.id === targetNodeId);
      this._placeLabel(el, n.x, n.y + 3.45, n.z, W, H);
    }

    for (const b of g.state.buildings) {
      const key = `b:${b.id}`;
      seen.add(key);
      const el = this._ensureLabel(key, 'bld');
      const spec = SPECS[b.type];
      if (!spec) continue;
      const statusShort = STATUS_SHORT[b.status] || '';
      el.classList.toggle('warn', WARN_SET.has(b.status));
      el.classList.toggle('idle', b.status === 'idle' || b.status === 'no_input' || b.status === 'storage');
      let color = '#ffb05e', name = spec.short;
      if (b.type === 'miner') {
        const node = g.nodeById(b.nodeId);
        if (node) { color = NODE_COLOR[node.type] || '#7fdcff'; name = `MINER · ${ITEMS[node.type]?.short || ''}`; }
      }
      this._setLabelText(el, name, '', statusShort, color);
      const h = LABEL_HEIGHT[b.type] || 3.6;
      this._placeLabel(el, b.x, b.y + h, b.z, W, H);
    }

    {
      const key = 'hub';
      const el = this._ensureLabel(key, 'bld hubdeliver');
      const showHub = g.mode === 'build' && g.state.tool === 'conveyor';
      const hubNear = g.mode !== 'build' && Math.hypot(g.player.x - g.hub.x, g.player.z - g.hub.z) < 19;
      if (showHub || hubNear) {
        seen.add(key);
        this._setLabelText(el, 'HUB', showHub ? 'DELIVERY DOCK' : 'TAP TO FABRICATE', '', '#7bf29a');
        el.classList.toggle('target', showHub ? !!g.linkSource : true);
        this._placeLabel(el, g.hub.x, g.hub.y + 6.7, g.hub.z, W, H);
      } else if (el.style.display !== 'none') el.style.display = 'none';
    }

    for (const [key, el] of [...this.labelEls]) {
      if (!seen.has(key) && key !== 'hub') { el.remove(); this.labelEls.delete(key); }
    }
  }
}
