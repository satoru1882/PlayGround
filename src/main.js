import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createWorld, terrainHeight } from './world.js';
import { Game } from './game.js';
import { UI } from './ui.js';
import { AudioEngine } from './audio.js';

const canvas = document.getElementById('scene');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
} catch (err) {
  console.error('WebGL unavailable', err);
  const foot = document.getElementById('start-foot');
  if (foot) foot.textContent = 'WEBGL UNAVAILABLE — ENABLE HARDWARE ACCELERATION';
  throw err;
}

renderer.setClearColor(0x8fc2e2, 1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.outputColorSpace = THREE.SRGBColorSpace;

// Detect software rasterisers (SwiftShader / llvmpipe) and scale the heavy
// post-processing path so the game stays responsive on CPU-only GPUs.
let lowPower = false;
try {
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) || '');
  lowPower = /swiftshader|llvmpipe|software|basic render/i.test(gpu);
} catch (err) { /* assume hardware GPU */ }
const coarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches || false;

/* ------------------------------------------------------------------ */
/*  Graphics quality option (persisted separately from the save)       */
/* ------------------------------------------------------------------ */
const QUALITY_KEY = 'satisfy-graphics-v1';
const QUALITY = {
  low:    { label: 'LOW',    renderScale: 0.72, maxDpr: 1.25, shadows: false, softShadows: false, shadowSize: 1024, bloom: false, bloomStrength: 0,    msaa: 0 },
  medium: { label: 'MEDIUM', renderScale: 0.88, maxDpr: 1.6,  shadows: true,  softShadows: false, shadowSize: 1024, bloom: true,  bloomStrength: 0.24, msaa: 2 },
  high:   { label: 'HIGH',   renderScale: 1.0,  maxDpr: 2,    shadows: true,  softShadows: true,  shadowSize: 2048, bloom: true,  bloomStrength: 0.36, msaa: 4 },
};
function initialQuality() {
  try {
    const stored = localStorage.getItem(QUALITY_KEY);
    if (stored && QUALITY[stored]) return stored;
  } catch (e) { /* storage unavailable */ }
  if (lowPower) return 'low';
  return coarsePointer ? 'medium' : 'high';
}
let quality = initialQuality();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 1100);

const world = createWorld(scene, renderer, { lowPower });
const game = new Game({ scene, world, camera, domElement: canvas });
const audio = new AudioEngine();
const ui = new UI({ game, audio });
ui.camera = camera;
ui.init();

/* ------------------------------------------------------------------ */
/*  Post-processing: HDR render -> subtle bloom -> ACES output         */
/* ------------------------------------------------------------------ */
const post = {
  composer: null,
  bloom: null,
  renderPass: null,
  outputPass: null,
  pixelRatio: 1,
};
function basePixelRatio() {
  const q = QUALITY[quality] || QUALITY.high;
  const dpr = Math.min(window.devicePixelRatio || 1, q.maxDpr);
  const scale = lowPower ? Math.min(q.renderScale, 0.88) : q.renderScale;
  return Math.max(0.55, dpr * scale);
}
{
  const q = QUALITY[quality];
  const pr = basePixelRatio();
  const rt = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: lowPower ? 0 : q.msaa,
  });
  post.pixelRatio = pr;
  post.composer = new EffectComposer(renderer, rt);
  post.composer.setPixelRatio(pr);
  post.renderPass = new RenderPass(scene, camera);
  post.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), q.bloomStrength, 0.55, 0.92);
  post.bloom.enabled = q.bloom;
  post.outputPass = new OutputPass();
  post.composer.addPass(post.renderPass);
  post.composer.addPass(post.bloom);
  post.composer.addPass(post.outputPass);
}

/* ------------------------------------------------------------------ */
/*  Resize                                                             */
/* ------------------------------------------------------------------ */
function resize() {
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const pr = basePixelRatio();
  post.pixelRatio = pr;
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  post.composer.setPixelRatio(pr);
  post.composer.setSize(w, h);
  baseFov = camera.aspect < 0.72 ? 70 : camera.aspect < 1.05 ? 62 : 54;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
let baseFov = 56;
resize();
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => window.setTimeout(resize, 120));
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
window.addEventListener('pageshow', resize);

function applyQuality(level, opts = {}) {
  if (!QUALITY[level]) return;
  quality = level;
  const q = QUALITY[level];
  // Toggling shadow support changes shader defines, so flag materials once.
  const shadowSig = `${q.shadows}|${q.softShadows}`;
  const prevSig = applyQuality._shadowSig;
  renderer.shadowMap.enabled = q.shadows;
  renderer.shadowMap.type = q.softShadows ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  if (prevSig && prevSig !== shadowSig) {
    scene.traverse((o) => {
      if (!o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) m.needsUpdate = true;
    });
  }
  applyQuality._shadowSig = shadowSig;
  world.setQuality(level);
  post.bloom.enabled = q.bloom;
  post.bloom.strength = q.bloomStrength;
  resize();
  if (opts.save !== false) {
    try { localStorage.setItem(QUALITY_KEY, level); } catch (e) { /* storage unavailable */ }
  }
  ui.setQuality?.(level);
}
applyQuality(quality, { save: false });
ui.onQualityChange = (level) => applyQuality(level, { save: true });

// Landscape-first on phones: request fullscreen + lock to landscape once play
// begins (permitted on Android Chrome and similar). Browsers that disallow it
// fall back to the rotate gate, and device rotation still triggers a resize.
function tryLockLandscape() {
  if (!window.matchMedia?.('(pointer: coarse)').matches) return;
  const lock = () => {
    try {
      const p = window.screen?.orientation?.lock?.('landscape');
      if (p && p.catch) p.catch(() => {});
    } catch (err) { /* unsupported */ }
  };
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) {
      const p = el.requestFullscreen({ navigationUI: 'hide' });
      if (p && p.then) p.then(lock).catch(lock); else lock();
    } else lock();
  } catch (err) { lock(); }
}
document.getElementById('start-btn')?.addEventListener('click', tryLockLandscape);

/* ------------------------------------------------------------------ */
/*  Camera rig — first person on foot, tactical overhead while building */
/* ------------------------------------------------------------------ */
const cam = {
  yaw: 0,
  lookPitch: 0,          // first-person pitch in radians (+ looks up)
  buildPitch: 0.9,
  tx: 0, ty: 3.4, tz: 0,
  exploreZoom: 1,
  buildZoom: 1,
  booted: false,
  mode: 'intro',
  bobPhase: 0,
};
const EYE_HEIGHT = 1.68;
const tmpTarget = new THREE.Vector3();
const tmpPos = new THREE.Vector3();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function introCamera(time) {
  const ang = 0.8 + time * 0.02 + Math.sin(time * 0.06) * 0.12;
  const radius = 16.5;
  const px = Math.sin(ang) * radius;
  const pz = Math.cos(ang) * radius;
  const ground = terrainHeight(px, pz);
  const py = Math.max(ground + 3.4, 6.4) + Math.sin(time * 0.32) * 0.2;
  camera.position.set(px, py, pz);
  // On wide screens keep the HUB in the open right-hand side of the frame.
  const off = camera.aspect > 1.05 ? 4.4 : 0;
  const rx = Math.cos(ang), rz = -Math.sin(ang);
  tmpTarget.set(-rx * off, 3.4, -rz * off);
  camera.lookAt(tmpTarget);
  cam.tx = tmpTarget.x; cam.ty = tmpTarget.y; cam.tz = tmpTarget.z;
  cam.mode = 'intro';
}

function updateCamera(dt, time) {
  // Vertical bob only while walking on the ground; the horizon stays level.
  if (!ui.started) { introCamera(time); return; }
  const prevMode = cam.mode;
  const g = game;
  const explore = g.mode !== 'build';
  const fx = Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);

  if (explore) {
    const p = g.player;
    const speedNorm = p.grounded ? Math.min(1, (p.speed || 0) / 5.5) : 0;
    cam.bobPhase += dt * (6.4 + speedNorm * 5.8) * speedNorm;
    const bobY = Math.sin(cam.bobPhase * 2) * 0.034 * speedNorm;
    const bobX = Math.cos(cam.bobPhase) * 0.024 * speedNorm;
    const rx = Math.cos(cam.yaw), rz = Math.sin(cam.yaw);
    tmpPos.set(
      p.x + rx * bobX,
      p.y + EYE_HEIGHT + bobY,
      p.z + rz * bobX,
    );
    if (!cam.booted || prevMode === 'intro') {
      cam.booted = true;
      camera.position.copy(tmpPos);
    } else {
      // Faster follow on foot; slightly softer when stepping out of build view.
      const k = 1 - Math.exp(-dt * (prevMode === 'explore' ? 24 : 9));
      camera.position.lerp(tmpPos, k);
    }
    cam.mode = 'explore';
    cam.lookPitch = clamp(cam.lookPitch, -0.72, 0.85);
    const cp = Math.cos(cam.lookPitch), sp = Math.sin(cam.lookPitch);
    tmpTarget.set(
      camera.position.x + fx * cp,
      camera.position.y + sp,
      camera.position.z + fz * cp,
    );
    const targetFov = baseFov * cam.exploreZoom;
    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 10));
      camera.updateProjectionMatrix();
    }
    camera.lookAt(tmpTarget);
    return;
  }

  // Build mode keeps the elevated tactical view focused on the build cursor.
  const c = g.cursor;
  const dx = c.x, dy = g.heightAt(c.x, c.z) + 0.9, dz = c.z;
  const targetDist = (camera.aspect < 0.72 ? 25 : camera.aspect < 1.1 ? 23 : 21) * cam.buildZoom;
  if (!cam.booted) cam.booted = true;
  if (prevMode !== 'build') {
    // Seed the orbit from the player and pull up/out smoothly to the cursor.
    cam.tx = g.player.x; cam.ty = g.player.y + EYE_HEIGHT * 0.7; cam.tz = g.player.z;
    cam.dist = 7.5;
    cam.buildPitch = 0.68;
  }
  cam.mode = 'build';
  const k = 1 - Math.exp(-dt * 6.5);
  cam.tx += (dx - cam.tx) * k;
  cam.ty += (dy - cam.ty) * k;
  cam.tz += (dz - cam.tz) * k;
  cam.dist += (targetDist - cam.dist) * (1 - Math.exp(-dt * 5.5));

  const pitch = clamp(cam.buildPitch, 0.42, 1.32);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  tmpTarget.set(cam.tx, cam.ty, cam.tz);
  tmpPos.set(
    cam.tx - fx * cam.dist * cp,
    cam.ty + cam.dist * sp,
    cam.tz - fz * cam.dist * cp,
  );
  const minY = terrainHeight(tmpPos.x, tmpPos.z) + 0.55;
  if (tmpPos.y < minY) tmpPos.y = minY;
  camera.position.lerp(tmpPos, 1 - Math.exp(-dt * (prevMode === 'build' ? 8.5 : 5.5)));
  const targetFov = baseFov;
  if (Math.abs(camera.fov - targetFov) > 0.01) {
    camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 10));
    camera.updateProjectionMatrix();
  }
  camera.lookAt(tmpTarget);
}

/* ------------------------------------------------------------------ */
/*  Keyboard / pointer / wheel input                                   */
/* ------------------------------------------------------------------ */
const keys = new Set();
const MOVE_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

function isTypingTarget(t) {
  if (!t) return false;
  const tag = t.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
}

window.addEventListener('pointerdown', () => audio.unlock(), { passive: true });

window.addEventListener('keydown', (e) => {
  if (isTypingTarget(e.target)) return;
  audio.unlock();
  const code = e.code;

  if (code === 'Escape') {
    if (ui.handleEscape()) { e.preventDefault(); return; }
    if (ui.started && game.mode === 'build') { game.enterExplore(); e.preventDefault(); }
    return;
  }
  if (!ui.started) {
    if (code === 'Enter') { ui.startGame(); e.preventDefault(); }
    return;
  }
  if (ui.isBlocked()) return;

  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault();
  // Keep keyboard gameplay from re-triggering whichever UI button was last tapped.
  if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
    try { document.activeElement.blur(); } catch (err) { /* noop */ }
  }

  if (code === 'KeyB') {
    if (e.repeat) return;
    if (game.mode === 'build') game.enterExplore(); else game.enterBuild();
  } else if (code === 'KeyR') {
    if (e.repeat) return;
    if (game.mode === 'build') game.rotateGhost();
  } else if (code === 'KeyF') {
    if (e.repeat) return;
    if (game.mode === 'build') game.placeGhost();
  } else if (code === 'Space' || code === 'KeyJ') {
    if (e.repeat) return;
    game.jumpPlayer();
  } else if (code === 'KeyQ') {
    cam.yaw += 0.13;
  } else if (code === 'KeyE') {
    cam.yaw -= 0.13;
  } else if (code === 'KeyM') {
    if (!e.repeat) game.beginMiningHold();
  }
  if (MOVE_CODES.has(code) || code === 'Space') keys.add(code);
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'KeyM') game.endMiningHold();
});
window.addEventListener('blur', () => { keys.clear(); game.endMiningHold(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { keys.clear(); game.endMiningHold(); } });

const look = { id: null, lastX: 0, lastY: 0, startX: 0, startY: 0, moved: false, t0: 0 };

canvas.addEventListener('pointerdown', (e) => {
  audio.unlock();
  if (!ui.started || ui.isBlocked()) return;
  if (look.id !== null) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  look.id = e.pointerId;
  look.lastX = look.startX = e.clientX;
  look.lastY = look.startY = e.clientY;
  look.moved = false;
  look.t0 = performance.now();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
});

canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== look.id) return;
  const dx = e.clientX - look.lastX, dy = e.clientY - look.lastY;
  look.lastX = e.clientX; look.lastY = e.clientY;
  if (!look.moved && Math.hypot(e.clientX - look.startX, e.clientY - look.startY) > 7) look.moved = true;
  if (!look.moved) return;
  const sens = e.pointerType === 'mouse' ? 0.0042 : 0.0058;
  cam.yaw += dx * sens;
  if (game.mode === 'build') cam.buildPitch = clamp(cam.buildPitch - dy * 0.0035, 0.48, 1.3);
  else cam.lookPitch = clamp(cam.lookPitch - dy * 0.0035, -0.72, 0.85);
  e.preventDefault();
});

function endLook(e) {
  if (e.pointerId !== look.id) return;
  const wasTap = !look.moved && performance.now() - look.t0 < 600;
  const x = e.clientX, y = e.clientY;
  look.id = null;
  try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
  if (wasTap && e.type === 'pointerup' && ui.started && !ui.isBlocked()) {
    game.handleTap(x, y);
  }
}
canvas.addEventListener('pointerup', endLook);
canvas.addEventListener('pointercancel', endLook);
canvas.addEventListener('lostpointercapture', (e) => { if (e.pointerId === look.id) look.id = null; });

canvas.addEventListener('wheel', (e) => {
  if (!ui.started || ui.isBlocked()) return;
  e.preventDefault();
  const k = Math.exp(clamp(e.deltaY, -140, 140) * 0.0012);
  if (game.mode === 'build') cam.buildZoom = clamp(cam.buildZoom * k, 0.62, 1.35);
  else cam.exploreZoom = clamp(cam.exploreZoom * k, 0.78, 1.3);
}, { passive: false });

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());

/* ------------------------------------------------------------------ */
/*  Main loop                                                          */
/* ------------------------------------------------------------------ */
let lastTime = performance.now();
let elapsed = 0;

function frame(nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : performance.now();
  let rawDt = (now - lastTime) / 1000;
  let dt = rawDt;
  lastTime = now;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.05) dt = 0.05;
  elapsed += dt;

  const blocked = !ui.started || ui.isBlocked();
  if (blocked) {
    game.updateAmbient(dt, elapsed);
  } else {
    let mx = ui.joy.x, mz = ui.joy.y;
    if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) mz += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) mz -= 1;
    if (game.mode === 'build') game.updateBuildCursor(dt, mx, mz, cam.yaw);
    else game.updatePlayer(dt, mx, mz, cam.yaw, elapsed);
    game.update(dt);
  }

  updateCamera(dt, elapsed);
  game.updateGuide(blocked ? -1 : elapsed);
  world.update(dt, elapsed, camera);
  if (ui.started) ui.updateWorldLabels();
  post.composer.render();
}
renderer.setAnimationLoop(frame);

// Convenience handle for debugging and automated smoke checks.
window.__satisfy = {
  game, ui, audio, camera, renderer, world, cam, scene, post,
  get quality() { return quality; },
  setQuality: (level) => applyQuality(level, { save: true }),
};
