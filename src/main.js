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
  quality: 1,
};
function basePixelRatio() {
  const dpr = window.devicePixelRatio || 1;
  if (lowPower) return 0.8;
  if (coarsePointer) return Math.min(dpr, 1.5);
  return Math.min(dpr, 2);
}
{
  const pr = basePixelRatio();
  const rt = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    samples: lowPower ? 0 : pr > 1.5 ? 2 : 4,
  });
  post.pixelRatio = pr;
  post.composer = new EffectComposer(renderer, rt);
  post.composer.setPixelRatio(pr);
  post.renderPass = new RenderPass(scene, camera);
  post.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.36, 0.55, 0.92);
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
  const pr = Math.max(0.5, basePixelRatio() * (post.quality < 1 ? 0.72 : 1));
  post.pixelRatio = pr;
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  post.composer.setPixelRatio(pr);
  post.composer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.72 ? 70 : camera.aspect < 1.05 ? 62 : 54;
  camera.updateProjectionMatrix();
}
resize();
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => window.setTimeout(resize, 120));
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
window.addEventListener('pageshow', resize);

/* ------------------------------------------------------------------ */
/*  Camera rig                                                         */
/* ------------------------------------------------------------------ */
const cam = {
  yaw: 0,
  pitch: 0.28,
  dist: 8,
  tx: 0, ty: 3.4, tz: 0,
  explorePitch: 0.28,
  buildPitch: 0.9,
  exploreZoom: 1,
  buildZoom: 1,
  booted: false,
};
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
}

function updateCamera(dt, time) {
  if (!ui.started) { introCamera(time); return; }
  const g = game;
  const explore = g.mode !== 'build';
  let dx, dy, dz, targetDist;
  if (explore) {
    dx = g.player.x; dy = g.player.y + 1.55; dz = g.player.z;
    cam.pitch += (cam.explorePitch - cam.pitch) * (1 - Math.exp(-dt * 6));
    targetDist = (camera.aspect < 0.72 ? 8.2 : 7.4) * cam.exploreZoom;
  } else {
    const c = g.cursor;
    dx = c.x; dy = g.heightAt(c.x, c.z) + 0.9; dz = c.z;
    cam.pitch += (cam.buildPitch - cam.pitch) * (1 - Math.exp(-dt * 5));
    targetDist = (camera.aspect < 0.72 ? 25 : camera.aspect < 1.1 ? 23 : 21) * cam.buildZoom;
  }
  if (!cam.booted) {
    cam.booted = true;
    cam.tx = dx; cam.ty = dy; cam.tz = dz;
    cam.pitch = explore ? cam.explorePitch : cam.buildPitch;
    cam.dist = targetDist;
  }
  const k = 1 - Math.exp(-dt * (explore ? 8 : 6.5));
  cam.tx += (dx - cam.tx) * k;
  cam.ty += (dy - cam.ty) * k;
  cam.tz += (dz - cam.tz) * k;
  cam.dist += (targetDist - cam.dist) * (1 - Math.exp(-dt * 5.5));

  const pitch = clamp(cam.pitch, 0.05, 1.32);
  const fx = Math.sin(cam.yaw), fz = -Math.cos(cam.yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  tmpTarget.set(cam.tx, cam.ty, cam.tz);
  tmpPos.set(
    cam.tx - fx * cam.dist * cp,
    cam.ty + cam.dist * sp,
    cam.tz - fz * cam.dist * cp,
  );
  const minY = terrainHeight(tmpPos.x, tmpPos.z) + 0.55;
  if (tmpPos.y < minY) tmpPos.y = minY;
  camera.position.lerp(tmpPos, 1 - Math.exp(-dt * 13));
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
  }
  if (MOVE_CODES.has(code) || code === 'Space') keys.add(code);
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); });
window.addEventListener('blur', () => keys.clear());
document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });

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
  cam.yaw -= dx * sens;
  if (game.mode === 'build') cam.buildPitch = clamp(cam.buildPitch - dy * 0.0035, 0.48, 1.3);
  else cam.explorePitch = clamp(cam.explorePitch - dy * 0.0035, 0.05, 0.82);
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
  else cam.exploreZoom = clamp(cam.exploreZoom * k, 0.62, 1.5);
}, { passive: false });

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());

/* ------------------------------------------------------------------ */
/*  Main loop                                                          */
/* ------------------------------------------------------------------ */
let lastTime = performance.now();
let elapsed = 0;
let perfWindow = 0, perfFrames = 0;

function frame(nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : performance.now();
  let rawDt = (now - lastTime) / 1000;
  let dt = rawDt;
  lastTime = now;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.05) dt = 0.05;
  elapsed += dt;

  // Adaptive quality: if a device struggles, drop render resolution and bloom.
  if (elapsed > 2.5 && rawDt > 0 && rawDt < 0.5) {
    perfWindow += rawDt; perfFrames++;
    if (perfWindow > 3.5) {
      const fps = perfFrames / perfWindow;
      if (fps < 26 && post.quality > 0) {
        post.quality = Math.max(0, post.quality - 1);
        if (post.quality === 0) post.bloom.strength = 0;
        resize();
      }
      perfWindow = 0; perfFrames = 0;
    }
  }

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
  world.update(dt, elapsed, camera);
  if (ui.started) ui.updateWorldLabels();
  post.composer.render();
}
renderer.setAnimationLoop(frame);

// Convenience handle for debugging and automated smoke checks.
window.__satisfy = { game, ui, audio, camera, renderer, world, cam, scene, post };
