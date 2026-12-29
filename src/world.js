import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  terrainMaps, rockMaps, barkMaps, foliageMaps, sandstoneMaps,
  grassTexture, cloudTexture, contactShadowTexture, createEnvironmentMap,
} from './textures.js';

/* ------------------------------------------------------------------ */
/*  Deterministic noise + terrain height field                         */
/* ------------------------------------------------------------------ */
export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(ix, iz) {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
function fbm(x, z, oct = 4) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x * freq + i * 17.3, z * freq - i * 9.1);
    norm += amp; amp *= 0.5; freq *= 2.03;
  }
  return sum / norm;
}

/** World height in metres. The landing zone is near flat; the rim rises into hills. */
export function terrainHeight(x, z) {
  const d = Math.hypot(x, z);
  const blend = smoothstep(16, 44, d);
  const rolling = (fbm(x * 0.032 + 3.1, z * 0.032 - 1.7) - 0.5) * 8.5
                + (fbm(x * 0.085 - 9.2, z * 0.085 + 4.4, 3) - 0.5) * 1.8;
  const rim = Math.pow(smoothstep(48, 120, d), 1.5) * (16 + fbm(x * 0.018 + 9.2, z * 0.018 - 4.1) * 11);
  const micro = (fbm(x * 0.32 + 11, z * 0.32 + 7, 2) - 0.5) * 0.2;
  return blend * (rolling + rim) + micro;
}

/* ------------------------------------------------------------------ */
/*  Shared sun direction (matches environment map + sky shader)        */
/* ------------------------------------------------------------------ */
const SUN_DIR = new THREE.Vector3(-32, 50, 30).normalize();
const boost = (hex, k = 1.25) => new THREE.Color(hex).multiplyScalar(k);

/* ------------------------------------------------------------------ */
/*  Resource nodes                                                     */
/* ------------------------------------------------------------------ */
export const NODE_DEFS = [
  { id: 'iron-a', type: 'iron_ore', x: 7.2, z: -5.8, purity: 'Pure' },
  { id: 'copper-a', type: 'copper_ore', x: 11.6, z: 5.4, purity: 'Normal' },
  { id: 'limestone-a', type: 'limestone', x: -8.6, z: 4.8, purity: 'Pure' },
  { id: 'iron-b', type: 'iron_ore', x: -11.6, z: -8.6, purity: 'Normal' },
  { id: 'coal-a', type: 'coal', x: 2.4, z: -14.6, purity: 'Normal' },
  { id: 'copper-b', type: 'copper_ore', x: 17.4, z: -7.4, purity: 'Impure' },
];

const NODE_PALETTES = {
  iron_ore: { rock: 0x566b82, rock2: 0x7d93a7, gem: 0xc5dcf0, emissive: 0x1b5d92, ring: 0x7fdcff, glow: 0x6ecbff },
  copper_ore: { rock: 0x7c5f4a, rock2: 0xaa8364, gem: 0xffa257, emissive: 0x823107, ring: 0xffa24d, glow: 0xff9a4e },
  limestone: { rock: 0x9b9382, rock2: 0xd2c8ad, gem: 0xf6ecd2, emissive: 0x4a4332, ring: 0xffe6a6, glow: 0xfff2d0 },
  coal: { rock: 0x30353c, rock2: 0x4d545e, gem: 0xff7a2f, emissive: 0x8a2a06, ring: 0xff8a3a, glow: 0xff7a2f },
};

const nodeDecalMat = new THREE.MeshBasicMaterial({
  map: contactShadowTexture(), color: 0x000000, transparent: true, opacity: 0.72,
  depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false,
});

function makeNode(def, index) {
  const pal = NODE_PALETTES[def.type];
  const rand = mulberry32(1337 + index * 71);
  const group = new THREE.Group();
  const y = terrainHeight(def.x, def.z);
  group.position.set(def.x, y, def.z);

  const rock = rockMaps();
  const rockMatA = new THREE.MeshStandardMaterial({
    color: boost(pal.rock, 1.28), map: rock.map, normalMap: rock.normalMap, roughnessMap: rock.roughnessMap,
    normalScale: new THREE.Vector2(1.2, 1.2), roughness: 1.0, metalness: 0.08, envMapIntensity: 0.65,
  });
  const rockMatB = new THREE.MeshStandardMaterial({
    color: boost(pal.rock2, 1.22), map: rock.map, normalMap: rock.normalMap, roughnessMap: rock.roughnessMap,
    normalScale: new THREE.Vector2(1.0, 1.0), roughness: 1.0, metalness: 0.1, envMapIntensity: 0.7,
  });
  const gemMat = new THREE.MeshStandardMaterial({
    color: boost(pal.gem, 1.05), emissive: new THREE.Color(pal.emissive), emissiveIntensity: 0.62,
    roughness: 0.12, metalness: 0.42, envMapIntensity: 1.9, flatShading: false,
  });
  const rockGeoA = new THREE.DodecahedronGeometry(1, 1);
  const rockGeoB = new THREE.OctahedronGeometry(1, 1);
  const shardGeo = new THREE.ConeGeometry(0.3, 1, 6);

  // soft grounding shadow
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.2), nodeDecalMat);
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; blob.renderOrder = 1; group.add(blob);

  // base skirt
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.48, 0.34, 14), rockMatA);
  base.position.y = 0.02; base.rotation.y = rand() * 3; base.receiveShadow = true; base.castShadow = true;
  group.add(base);

  const rocks = [
    [-0.9, 0.55, 0.3, 1.15], [0.9, 0.5, -0.2, 1.0], [0.1, 0.75, -0.85, 1.05],
    [-0.55, 0.42, -0.95, 0.8], [0.95, 0.38, 0.85, 0.8], [-1.15, 0.32, 0.95, 0.65],
    [0.35, 0.3, 1.15, 0.55],
  ];
  for (const [x, sy, z, s] of rocks) {
    const m = new THREE.Mesh(rand() > 0.5 ? rockGeoA : rockGeoB, rand() > 0.45 ? rockMatA : rockMatB);
    m.position.set(x + (rand() - 0.5) * 0.25, sy * 0.72, z + (rand() - 0.5) * 0.25);
    m.scale.set(s * (0.95 + rand() * 0.3), sy * (1.1 + rand() * 0.4), s * (0.95 + rand() * 0.25));
    m.rotation.set(rand() * 2, rand() * 3, rand() * 1.4);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }
  // crystal / ore veins — clustered, slightly leaning shards
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + rand() * 0.6;
    const r = 0.3 + rand() * 1.15;
    const shard = new THREE.Mesh(shardGeo, gemMat);
    const h = 0.5 + rand() * 0.95;
    shard.scale.set(0.55 + rand() * 0.45, h, 0.55 + rand() * 0.45);
    shard.position.set(Math.cos(a) * r, 0.48 + h * 0.3, Math.sin(a) * r);
    shard.rotation.set((rand() - 0.5) * 0.55, rand() * 3, (rand() - 0.5) * 0.55);
    shard.castShadow = true; shard.receiveShadow = true;
    group.add(shard);
  }

  // holographic claim ring on the ground
  const ringMat = new THREE.MeshBasicMaterial({
    color: pal.ring, transparent: true, opacity: 0.66, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.54, 2.65, 96), ringMat);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.16;
  group.add(ring);
  const ringMat2 = ringMat.clone(); ringMat2.opacity = 0.3;
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(2.84, 2.88, 64, 1, 0, Math.PI * 0.6), ringMat2);
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.17;
  group.add(ring2);

  // tall beacon light so nodes read from a distance
  const beaconMat = new THREE.MeshBasicMaterial({ color: pal.glow, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false });
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 1.5, 8), beaconMat);
  beacon.position.set(1.65, 2.15, -1.1);
  group.add(beacon);
  const beaconTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), beaconMat);
  beaconTip.position.set(1.65, 2.98, -1.1);
  group.add(beaconTip);

  const node = {
    id: def.id, type: def.type, purity: def.purity, x: def.x, z: def.z, y,
    group, ring, ringMat, ring2, ringMat2, beaconTip, beaconMat,
    occupiedBy: null, radius: 2.1,
  };
  group.traverse(o => { o.userData.nodeRef = node; });
  return node;
}

/* ------------------------------------------------------------------ */
/*  Sky, planet, clouds, sun                                           */
/* ------------------------------------------------------------------ */
function makeSky() {
  const geo = new THREE.SphereGeometry(470, 48, 28);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: {
      uZenith: { value: new THREE.Color(0x205a9e) },
      uMid: { value: new THREE.Color(0x6ea9d8) },
      uHorizon: { value: new THREE.Color(0xeadfca) },
      uGround: { value: new THREE.Color(0x9aa69b) },
      uSun: { value: SUN_DIR.clone() },
      uSunColor: { value: new THREE.Color(0xfff2d9) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vDir;
      uniform vec3 uZenith; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uGround;
      uniform vec3 uSun; uniform vec3 uSunColor; uniform float uTime;

      float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm2(vec2 p) {
        float v = 0.0, a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) { v += a * noise2(p); p = rot * p * 2.03 + 11.7; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -1.0, 1.0);
        float up = max(h, 0.0);

        // Rayleigh-style vertical gradient
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, up));
        col = mix(col, uZenith, smoothstep(0.15, 0.78, up));

        // warm forward scattering around the sun
        float sd = max(dot(d, uSun), 0.0);
        float mie = pow(sd, 6.0) * 0.16 + pow(sd, 42.0) * 0.3 + pow(sd, 180.0) * 0.8;
        col += uSunColor * mie * (0.4 + 0.6 * (1.0 - up));

        // crisp solar disc
        float disc = smoothstep(0.99955, 0.99982, sd);
        col += uSunColor * disc * 12.0;

        // high-altitude cirrus wisps painted onto the sky dome
        if (h > 0.0) {
          vec2 cuv = d.xz / (h + 0.24) * 1.45;
          cuv.x += uTime * 0.005;
          float n = fbm2(cuv * 1.12);
          float n2 = fbm2(cuv * 2.85 + vec2(5.2, 1.4));
          float wisps = smoothstep(0.52, 0.8, n * 0.7 + n2 * 0.3);
          wisps *= smoothstep(0.0, 0.2, h) * 0.55;
          float lit = smoothstep(0.3, 0.78, n2 * 0.55 + n * 0.45 + sd * 0.3);
          vec3 ccol = mix(vec3(0.5, 0.6, 0.74), vec3(1.0, 0.965, 0.9), lit);
          ccol += uSunColor * pow(sd, 5.0) * 0.28;
          col = mix(col, ccol, wisps);
        }

        // horizon haze band
        col = mix(col, uHorizon * 1.05, exp(-up * 17.0) * 0.62);
        // below the horizon blend into hazy ground bounce
        col = mix(col, uGround, smoothstep(0.0, -0.22, h));

        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -20;
  mesh.frustumCulled = false;
  return mesh;
}

function makePlanet() {
  const group = new THREE.Group();
  const geo = new THREE.SphereGeometry(24, 64, 44);
  const mat = new THREE.ShaderMaterial({
    fog: false, toneMapped: false, transparent: true, depthWrite: false,
    uniforms: {
      uA: { value: new THREE.Color(0xa8cbe6) },
      uB: { value: new THREE.Color(0x3f6f9f) },
      uC: { value: new THREE.Color(0xe9d3b4) },
      uLight: { value: SUN_DIR.clone() },
    },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec3 vW;
      void main() {
        vL = normalize(position);
        vN = normalize(normalMatrix * normal);
        vW = normalize(mat3(modelMatrix) * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vN; varying vec3 vL; varying vec3 vV; varying vec3 vW;
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform vec3 uLight;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
      float fbm(vec2 p) { float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+3.1; a*=0.5; } return v; }
      void main() {
        float lat = vL.y;
        float turb = fbm(vec2(lat * 26.0, atan(vL.z, vL.x) * 2.2));
        float bands = sin(lat * 15.0 + turb * 2.2 + sin(vL.x * 4.0) * 1.1) * 0.5 + 0.5;
        float swirl = smoothstep(0.62, 0.86, fbm(vec2(lat * 34.0 + 4.0, atan(vL.z, vL.x) * 3.0))) * 0.4;
        vec3 base = mix(uB, uA, bands);
        base = mix(base, uC, swirl);
        float diff = clamp(dot(normalize(vW), normalize(uLight)) * 0.85 + 0.15, 0.0, 1.0);
        float rim = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 2.8);
        vec3 col = base * (0.045 + 1.15 * diff) + vec3(0.48, 0.72, 1.0) * rim * 0.8;
        gl_FragColor = vec4(col, 0.97);
      }`,
  });
  const sphere = new THREE.Mesh(geo, mat);
  group.add(sphere);

  const ringGeo = new THREE.RingGeometry(31, 47, 96, 1);
  const ringMat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { uCol: { value: new THREE.Color(0xdaccE8) } },
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 31.0) / 16.0;
        float band = 0.35 + 0.45 * sin(t * 42.0) + 0.16 * sin(t * 88.0 + 1.3);
        float edge = smoothstep(0.0, 0.1, t) * smoothstep(1.0, 0.8, t);
        gl_FragColor = vec4(uCol, max(band, 0.0) * edge * 0.58); }`,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.set(-Math.PI / 2 + 0.42, 0.24, 0.32);
  group.add(ring);
  group.userData.sphere = sphere;
  group.userData.ring = ring;
  return group;
}

/* ------------------------------------------------------------------ */
/*  Geometry helpers for organic scenery                               */
/* ------------------------------------------------------------------ */
function lumpySphere(radius, detail, seed) {
  let geo = new THREE.IcosahedronGeometry(radius, detail);
  geo = mergeVertices(geo, 1e-4);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    const d = 1 + 0.2 * Math.sin(n.x * 4.3 + seed)
                + 0.15 * Math.sin(n.y * 5.7 + n.z * 3.1 + seed * 1.7)
                + 0.09 * Math.sin(n.z * 7.2 + n.x * 2.2 + seed * 2.3);
    v.multiplyScalar(d);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function makeConiferGeometry(seed) {
  let geo = new THREE.ConeGeometry(1, 1, 14, 5, false);
  geo = mergeVertices(geo, 1e-4);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = v.y + 0.5;
    const a = Math.atan2(v.z, v.x);
    const r = Math.hypot(v.x, v.z);
    const wobble = 1 + 0.2 * Math.sin(a * 3 + t * 7 + seed) + 0.12 * Math.sin(a * 5 - t * 11 + seed * 2.1);
    v.x *= wobble; v.z *= wobble;
    // needle skirts droop slightly near the lower rim
    v.y -= r * 0.14 + Math.sin(a * 4 + seed) * 0.025;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function makeSpireGeometry(seed) {
  const pts = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const base = 1.0 - 0.52 * smoothstep(0.0, 0.74, t) - 0.46 * smoothstep(0.74, 1.0, t);
    pts.push(new THREE.Vector2(Math.max(0.015, base), t));
  }
  let geo = new THREE.LatheGeometry(pts, 16);
  geo = mergeVertices(geo, 1e-4);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const a = Math.atan2(v.z, v.x);
    const y = v.y;
    const strata = 1 + 0.12 * Math.sin(y * 21 + seed) + 0.09 * Math.sin(a * 3 + seed) + 0.06 * Math.sin(a * 7 + y * 9 + seed * 2.0);
    v.x *= strata; v.z *= strata;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function makeGrassGeometry() {
  const w = 0.5, h = 0.8;
  const pos = [], uv = [], idx = [], nrm = [];
  const addQuad = (ax, az) => {
    const base = pos.length / 3;
    // vertices along the card's local tangent (ax, 0, az)
    pos.push(-ax * w, 0, -az * w, ax * w, 0, az * w, ax * w, h, az * w, -ax * w, h, -az * w);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    nrm.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  addQuad(1, 0);
  addQuad(0, 1);
  addQuad(0.7071, 0.7071);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function makeTerrain() {
  const size = 300, seg = 180;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cGrassA = new THREE.Color(0x5c8a45), cGrassB = new THREE.Color(0x95ab58);
  const cGold = new THREE.Color(0xbfa75c), cRock = new THREE.Color(0x9a8c78);
  const cMoss = new THREE.Color(0x3e7050), cDirt = new THREE.Color(0x8a7458);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = terrainHeight(x, z);
    pos.setY(i, h);
    const n = fbm(x * 0.055 + 5.1, z * 0.055 - 2.4, 3);
    const patch = fbm(x * 0.14 - 8.2, z * 0.14 + 6.3, 3);
    tmp.copy(cGrassA).lerp(cGrassB, smoothstep(0.3, 0.72, n));
    tmp.lerp(cMoss, smoothstep(0.55, 0.8, fbm(x * 0.11 + 21, z * 0.11 - 14, 2)) * 0.5);
    tmp.lerp(cGold, smoothstep(0.57, 0.78, patch) * 0.55);
    // bare soil in the immediate landing yard
    tmp.lerp(cDirt, smoothstep(9.5, 5.2, Math.hypot(x, z)) * 0.36);
    const hx = terrainHeight(x + 0.9, z) - terrainHeight(x - 0.9, z);
    const hz = terrainHeight(x, z + 0.9) - terrainHeight(x, z - 0.9);
    const slope = Math.min(1, Math.hypot(hx, hz) * 0.75);
    tmp.lerp(cRock, Math.min(1, smoothstep(0.35, 0.95, slope) + smoothstep(4.5, 16, h) * 0.85));
    const shade = 0.9 + (hash2(Math.floor(x * 3.1), Math.floor(z * 3.1)) - 0.5) * 0.16;
    colors[i * 3] = tmp.r * shade; colors[i * 3 + 1] = tmp.g * shade; colors[i * 3 + 2] = tmp.b * shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const tm = terrainMaps();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: tm.map, normalMap: tm.normalMap, roughnessMap: tm.roughnessMap,
    normalScale: new THREE.Vector2(1.15, 1.15), roughness: 1.0, metalness: 0.0, envMapIntensity: 0.35,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Creatures — tiny ambient critters (purely decorative)              */
/* ------------------------------------------------------------------ */
function makeCritters(scene) {
  const critters = [];
  const bodyGeo = new THREE.SphereGeometry(0.2, 12, 8);
  bodyGeo.scale(1.5, 0.8, 1.0);
  const wingGeo = new THREE.CircleGeometry(0.34, 10);
  wingGeo.rotateX(-Math.PI / 2);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffc24a, emissive: 0xff8a1a, emissiveIntensity: 0.35, roughness: 0.45 });
  const wingMat = new THREE.MeshBasicMaterial({ color: 0xffe9cf, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const rand = mulberry32(4242);
  for (let i = 0; i < 11; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(bodyGeo, bodyMat));
    const wl = new THREE.Mesh(wingGeo, wingMat); wl.position.x = -0.24; wl.rotation.z = 0.25; g.add(wl);
    const wr = new THREE.Mesh(wingGeo, wingMat); wr.position.x = 0.24; wr.rotation.z = -0.25; g.add(wr);
    g.scale.setScalar(0.7 + rand() * 0.5);
    const radius = 13 + rand() * 21, ang = rand() * Math.PI * 2;
    g.userData = { radius, ang, speed: (0.07 + rand() * 0.1) * (rand() > 0.5 ? 1 : -1), phase: rand() * 6, height: 2.2 + rand() * 4.2, cx: (rand() - 0.5) * 14, cz: (rand() - 0.5) * 14, wl, wr };
    scene.add(g); critters.push(g);
  }
  return critters;
}

/* ------------------------------------------------------------------ */
/*  World assembly                                                     */
/* ------------------------------------------------------------------ */
export function createWorld(scene, renderer, opts = {}) {
  const rand = mulberry32(20261228);
  const lowPower = !!opts.lowPower;

  // Sky + distant planet
  const sky = makeSky();
  scene.add(sky);
  const planet = makePlanet();
  planet.position.set(64, 72, -330);
  planet.scale.setScalar(1.45);
  scene.add(planet);

  // Sparse high-altitude stars (faint in daylight, visible near the zenith)
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 180; i++) {
    const a = rand() * Math.PI * 2, e = 0.25 + rand() * 0.72, r = 430;
    starPos.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdfe9ff, size: 1.0, sizeAttenuation: false, transparent: true, opacity: 0.4, depthWrite: false, fog: false }));
  stars.renderOrder = -19; scene.add(stars);

  // Lighting rig
  const hemi = new THREE.HemisphereLight(0xbdd9ff, 0x6a6548, 0.82);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xffe9d2, 0.16);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff0d2, 3.45);
  sun.position.copy(SUN_DIR).multiplyScalar(90);
  sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  if (lowPower) {
    sun.shadow.mapSize.set(1024, 1024);
  } else {
    sun.shadow.mapSize.set(2048, 2048);
  }
  sun.shadow.camera.left = -38; sun.shadow.camera.right = 38;
  sun.shadow.camera.top = 38; sun.shadow.camera.bottom = -38;
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 180;
  sun.shadow.bias = -0.00028; sun.shadow.normalBias = 0.035;
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0x8ebcff, 0.42);
  fill.position.set(38, 20, -36);
  scene.add(fill);

  scene.fog = new THREE.FogExp2(0xc3d5da, 0.0046);
  scene.background = new THREE.Color(0x9cc5e2);

  // Image-based lighting for believable metal, glass and crystal reflections
  let environment = null;
  if (renderer) {
    environment = createEnvironmentMap(renderer);
    scene.environment = environment;
    scene.environmentIntensity = 0.95;
  }

  // Cumulus cloud banks (procedural sprite atlases, three variants)
  const cloudTex = [cloudTexture(1), cloudTexture(2), cloudTexture(3)];
  const clouds = [];
  const cloudData = [
    [-150, 92, -280, 160, 58, 0], [86, 108, -330, 190, 66, 1], [235, 82, -200, 118, 40, 2],
    [-58, 124, -400, 200, 72, 2], [-265, 98, -175, 140, 48, 1], [175, 100, -148, 98, 34, 0],
    [22, 136, -470, 190, 62, 1], [-210, 124, -350, 160, 54, 0], [285, 90, -84, 128, 44, 2],
    [-132, 88, 85, 112, 36, 2], [64, 92, 118, 120, 40, 0],
  ];
  for (const [x, y, z, sx, sy, t] of cloudData) {
    const mat = new THREE.SpriteMaterial({
      map: cloudTex[t], transparent: true, opacity: 0.86, depthWrite: false, fog: false,
      color: t === 1 ? 0xfff6ea : 0xfffaf2,
    });
    const s = new THREE.Sprite(mat); s.position.set(x, y, z); s.scale.set(sx, sy, 1); s.renderOrder = -15;
    clouds.push(s); scene.add(s);
  }

  // Terrain
  const terrain = makeTerrain();
  scene.add(terrain);

  // Resource nodes
  const nodes = NODE_DEFS.map((d, i) => makeNode(d, i));
  for (const n of nodes) scene.add(n.group);
  const nodeFootprints = nodes.map(n => ({ x: n.x, z: n.z, r: 3.1 }));
  const isFree = (x, z, extra = 0) => {
    if (Math.hypot(x, z) < 6.4 + extra) return false;
    for (const n of nodeFootprints) if (Math.hypot(x - n.x, z - n.z) < n.r + extra) return false;
    return true;
  };

  // Grass + low meadow shrubs (crossed alpha-tested cards)
  {
    const GRASS_COUNT = 3300;
    const SHRUB_COUNT = 420;
    const COUNT = GRASS_COUNT + SHRUB_COUNT;
    const geo = makeGrassGeometry();
    const mat = new THREE.MeshStandardMaterial({
      map: grassTexture(), alphaTest: 0.34, side: THREE.DoubleSide,
      roughness: 0.92, metalness: 0.0, color: 0xffffff, envMapIntensity: 0.45,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
    const dummy = new THREE.Object3D();
    const grassCols = [
      new THREE.Color(0xf4ffd9), new THREE.Color(0xffffff), new THREE.Color(0xe2f0c4),
      new THREE.Color(0xfff4cf), new THREE.Color(0xd8e8c0),
    ];
    const shrubCols = [
      new THREE.Color(0xb8d6a4), new THREE.Color(0xa6c99a), new THREE.Color(0xc9dca2),
      new THREE.Color(0x9fc0a2),
    ];
    let placed = 0, guard = 0;
    while (placed < COUNT && guard++ < 30000) {
      const isShrub = placed >= GRASS_COUNT;
      const r = 3.6 + Math.pow(rand(), 0.7) * (isShrub ? 38 : 44);
      const a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, isShrub ? 0.4 : (r < 12 ? 0.6 : -0.4))) continue;
      // keep the landing path and build pads a little clearer
      if (Math.abs(x) < 2.6 && z > 0 && z < 14) continue;
      const s = isShrub ? 1.25 + rand() * 0.9 : 0.62 + rand() * 0.82;
      dummy.position.set(x, terrainHeight(x, z) - 0.02, z);
      dummy.rotation.set(0, rand() * 6.28, 0);
      dummy.scale.set(s * (isShrub ? 1.45 : 1), s * (isShrub ? 0.72 : (0.8 + rand() * 0.65)), s * (isShrub ? 1.45 : 1));
      dummy.updateMatrix();
      mesh.setMatrixAt(placed, dummy.matrix);
      const pal = isShrub ? shrubCols : grassCols;
      mesh.setColorAt(placed, pal[Math.floor(rand() * pal.length)]);
      placed++;
    }
    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  // Small bioluminescent pods scattered through the meadow
  {
    const podGeo = new THREE.SphereGeometry(0.2, 10, 8);
    podGeo.scale(0.85, 1.15, 0.85);
    const podMat = new THREE.MeshStandardMaterial({
      color: 0xbafff0, emissive: 0x2fe0c8, emissiveIntensity: 1.15, roughness: 0.28, metalness: 0.05, envMapIntensity: 1.2,
    });
    const pods = new THREE.InstancedMesh(podGeo, podMat, 65);
    const dummy = new THREE.Object3D();
    let pc = 0, guard = 0;
    while (pc < 65 && guard++ < 5000) {
      const r = 7 + Math.pow(rand(), 0.8) * 34, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 0.9)) continue;
      const y = terrainHeight(x, z);
      const s = 0.65 + rand() * 0.75;
      dummy.position.set(x, y + 0.26 * s, z); dummy.rotation.set(rand() * 0.3, rand() * 6, rand() * 0.3); dummy.scale.setScalar(s); dummy.updateMatrix();
      pods.setMatrixAt(pc, dummy.matrix); pc++;
    }
    pods.count = pc; pods.instanceMatrix.needsUpdate = true;
    pods.castShadow = false; pods.receiveShadow = true; pods.frustumCulled = false;
    scene.add(pods);
  }

  // Boulders (smooth lumpy geometry + rock PBR maps)
  {
    const COUNT = 115;
    const geo = lumpySphere(1, 1, 3.7);
    const rm = rockMaps();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff, map: rm.map, normalMap: rm.normalMap, roughnessMap: rm.roughnessMap,
      normalScale: new THREE.Vector2(1.1, 1.1), roughness: 1.0, metalness: 0.04, envMapIntensity: 0.55,
    });
    const rocks = new THREE.InstancedMesh(geo, mat, COUNT);
    const cols = [boost(0x7f7c70, 1.15), boost(0x9a9283, 1.15), boost(0x667478, 1.2), boost(0xa5947d, 1.1), boost(0x788271, 1.15)];
    const dummy = new THREE.Object3D();
    let placed = 0, guard = 0;
    while (placed < COUNT && guard++ < 7000) {
      const r = 8.5 + Math.pow(rand(), 0.8) * 42, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 1.2)) continue;
      const s = 0.35 + Math.pow(rand(), 1.7) * 1.9;
      dummy.position.set(x, terrainHeight(x, z) + s * 0.24, z);
      dummy.rotation.set(rand() * 3, rand() * 6, rand() * 3);
      dummy.scale.set(s * (0.8 + rand() * 0.6), s * (0.55 + rand() * 0.48), s * (0.8 + rand() * 0.6));
      dummy.updateMatrix(); rocks.setMatrixAt(placed, dummy.matrix); rocks.setColorAt(placed, cols[Math.floor(rand() * cols.length)]); placed++;
    }
    rocks.count = placed; rocks.castShadow = true; rocks.receiveShadow = true; rocks.frustumCulled = false;
    rocks.instanceMatrix.needsUpdate = true; if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    scene.add(rocks);
  }

  // Trees: broadleaf + layered conifers framing the landing zone
  {
    const trees = [];
    const curated = [
      [22.5, -8.5, 1.15, 0], [26, 8, 1.0, 1], [-21.5, -11.5, 1.2, 0], [-25, 10, 1.05, 1],
      [17.5, 20, 0.95, 0], [-18, 22, 1.1, 0], [28, -22, 1.25, 1], [-30, -20, 1.1, 0],
      [12, -29, 1.15, 0], [-10, -30, 1.25, 1], [31, 2, 1.15, 0], [-33, -2, 1.3, 1],
      [40, 19, 1.2, 0], [-40, 18, 1.15, 0], [38, -12, 1.3, 1], [-39, -15, 1.2, 1],
    ];
    for (const [x, z, s, kind] of curated) trees.push({ x, z, s, kind, hue: rand() });
    let guard = 0;
    while (trees.length < 62 && guard++ < 1200) {
      const r = 28 + rand() * 42, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 2.0)) continue;
      trees.push({ x, z, s: 0.85 + rand() * 0.7, kind: rand() < 0.48 ? 0 : 1, hue: rand() });
    }
    const broad = trees.filter(t => t.kind === 0), pine = trees.filter(t => t.kind === 1);
    const dummy = new THREE.Object3D();
    const bm = barkMaps(), fm = foliageMaps();

    const trunkMat = new THREE.MeshStandardMaterial({
      color: boost(0x8a6e55, 1.35), map: bm.map, normalMap: bm.normalMap, roughnessMap: bm.roughnessMap,
      normalScale: new THREE.Vector2(1.15, 1.15), roughness: 1.0, metalness: 0.0, envMapIntensity: 0.45,
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, map: fm.map, normalMap: fm.normalMap, roughnessMap: fm.roughnessMap,
      normalScale: new THREE.Vector2(1.15, 1.15), roughness: 1.0, metalness: 0.0, envMapIntensity: 0.5,
    });

    if (broad.length) {
      const trunkGeo = new THREE.CylinderGeometry(0.14, 0.34, 3.9, 12, 3);
      trunkGeo.translate(0, 1.95, 0);
      const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, broad.length);
      // five overlapping foliage lobes per tree -> lush, irregular crowns
      const lobesPer = 5;
      const canopyGeo = lumpySphere(1.28, 2, 11.3);
      const canopies = new THREE.InstancedMesh(canopyGeo, foliageMat, broad.length * lobesPer);
      const bcol = [
        boost(0x2f8c75, 1.35), boost(0x3b9b57, 1.3), boost(0x7a58b0, 1.35),
        boost(0x4a7db2, 1.35), boost(0xb4569a, 1.25),
      ];
      const weights = [0.3, 0.28, 0.17, 0.15, 0.1];
      const pickCol = (h) => { let acc = 0; for (let i = 0; i < weights.length; i++) { acc += weights[i]; if (h < acc) return bcol[i]; } return bcol[0]; };
      const lobes = [
        [0, 3.55, 0, 1.12, 1.02], [0.96, 3.02, 0.3, 0.86, 0.78],
        [-0.92, 3.12, -0.34, 0.9, 0.82], [0.22, 3.08, -0.98, 0.82, 0.76],
        [-0.24, 2.86, 0.98, 0.82, 0.74],
      ];
      broad.forEach((t, i) => {
        const y = terrainHeight(t.x, t.z);
        dummy.position.set(t.x, y, t.z); dummy.rotation.set(0, t.hue * 6.28, 0); dummy.scale.set(t.s, t.s, t.s); dummy.updateMatrix();
        trunks.setMatrixAt(i, dummy.matrix);
        const col = pickCol(t.hue);
        for (let l = 0; l < lobesPer; l++) {
          const [lx, ly, lz, sx, sy] = lobes[l];
          const ca = t.hue * 6.28 + l * 2.2;
          const cos = Math.cos(ca), sin = Math.sin(ca);
          const px = t.x + (lx * cos - lz * sin) * t.s, pz = t.z + (lx * sin + lz * cos) * t.s;
          dummy.position.set(px, y + (ly + (l - 1) * 0.16) * t.s, pz);
          dummy.rotation.set(t.hue * 2 + l, ca, 0.1 * l);
          dummy.scale.set(t.s * sx, t.s * sy, t.s * sx);
          dummy.updateMatrix();
          const idx = i * lobesPer + l;
          canopies.setMatrixAt(idx, dummy.matrix);
          // slightly lighter upper lobes catch the sun
          const c2 = col.clone().multiplyScalar(l === 0 ? 1.1 : 0.92);
          canopies.setColorAt(idx, c2);
        }
      });
      trunks.castShadow = true; trunks.receiveShadow = true; canopies.castShadow = true; canopies.receiveShadow = true;
      trunks.frustumCulled = false; canopies.frustumCulled = false;
      trunks.instanceMatrix.needsUpdate = true; canopies.instanceMatrix.needsUpdate = true; canopies.instanceColor.needsUpdate = true;
      scene.add(trunks, canopies);
    }

    if (pine.length) {
      const trunkGeo = new THREE.CylinderGeometry(0.11, 0.27, 5.2, 10, 3); trunkGeo.translate(0, 2.6, 0);
      const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pine.length);
      const LAYERS = 5;
      const coneGeo = makeConiferGeometry(2.4);
      const layers = [];
      for (let l = 0; l < LAYERS; l++) layers.push(new THREE.InstancedMesh(coneGeo, foliageMat, pine.length));
      const pcol = [boost(0x2d6e52, 1.32), boost(0x357b60, 1.3), boost(0x4e8a54, 1.28), boost(0x2b6070, 1.35)];
      const layerY = [2.7, 3.75, 4.75, 5.65, 6.45], layerH = [1.95, 1.8, 1.6, 1.38, 1.05], layerR = [1.38, 1.15, 0.94, 0.72, 0.48];
      pine.forEach((t, i) => {
        const y = terrainHeight(t.x, t.z);
        dummy.position.set(t.x, y, t.z); dummy.rotation.set(0, t.hue * 6.28, 0); dummy.scale.set(t.s, t.s, t.s); dummy.updateMatrix();
        trunks.setMatrixAt(i, dummy.matrix);
        for (let l = 0; l < LAYERS; l++) {
          dummy.position.set(t.x, y + (layerY[l] + layerH[l] * 0.5) * t.s, t.z);
          dummy.rotation.set(0, t.hue * 5 + l * 0.7, 0);
          dummy.scale.set(t.s * layerR[l], t.s * layerH[l], t.s * layerR[l]);
          dummy.updateMatrix();
          layers[l].setMatrixAt(i, dummy.matrix);
          layers[l].setColorAt(i, pcol[(i + l) % pcol.length].clone().multiplyScalar(1 - l * 0.035));
        }
      });
      for (const m of [trunks, ...layers]) {
        m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true; scene.add(m);
      }
    }
  }

  // Distant sandstone mesas, buttes and ridge silhouettes
  {
    const sm = sandstoneMaps();
    const mats = [0xffffff, 0xf2e8d6, 0xd8d6c8].map((c) => new THREE.MeshStandardMaterial({
      color: c, map: sm.map, normalMap: sm.normalMap, roughnessMap: sm.roughnessMap,
      normalScale: new THREE.Vector2(1.2, 1.2), roughness: 1.0, metalness: 0.0, envMapIntensity: 0.3,
    }));
    const spires = [
      [-58, -74, 7, 30], [-38, -92, 9, 24], [-78, -50, 6, 25], [58, -84, 8, 34],
      [80, -50, 6, 27], [22, -104, 10, 26], [-12, -112, 8, 23], [102, 8, 8, 31],
      [-103, 6, 10, 36], [88, 52, 7, 25], [-86, 60, 9, 29], [18, 104, 9, 26],
      [54, 98, 8, 23], [-52, 96, 11, 27],
    ];
    spires.forEach(([x, z, r, h], i) => {
      const geo = makeSpireGeometry(i * 1.9);
      const m = new THREE.Mesh(geo, mats[i % 3]);
      m.scale.set(r, h, r * (0.8 + rand() * 0.3));
      m.position.set(x, terrainHeight(x, z) - 3, z);
      m.rotation.y = rand() * 6;
      scene.add(m);
    });
  }

  // Floating pollen / dust motes catching the sun
  const sporeCount = 85;
  const sporeGeo = new THREE.BufferGeometry();
  const sporePos = new Float32Array(sporeCount * 3), sporeCol = new Float32Array(sporeCount * 3), sporeBase = [];
  const cA = new THREE.Color(0xa8ffef), cB = new THREE.Color(0xffe39a);
  for (let i = 0; i < sporeCount; i++) {
    const r = 3 + rand() * 26, a = rand() * Math.PI * 2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.85, y = terrainHeight(x, z) + 1.2 + rand() * 6;
    sporeBase.push([x, y, z, rand() * 6.28, 0.4 + rand() * 0.8]);
    sporePos.set([x, y, z], i * 3);
    const col = rand() < 0.72 ? cA : cB;
    sporeCol.set([col.r, col.g, col.b], i * 3);
  }
  sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePos, 3));
  sporeGeo.setAttribute('color', new THREE.BufferAttribute(sporeCol, 3));
  const spores = new THREE.Points(sporeGeo, new THREE.PointsMaterial({
    size: 0.12, vertexColors: true, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
  }));
  scene.add(spores);

  const critters = makeCritters(scene);
  const cloudsDrift = clouds.map(c => ({ obj: c, baseX: c.position.x }));

  /** Graphics quality hook: shadow resolution / enable is controlled from main.js. */
  function setQuality(level) {
    const high = level === 'high';
    const low = level === 'low';
    sun.castShadow = !low;
    sun.shadow.mapSize.set(high ? 2048 : 1024, high ? 2048 : 1024);
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    sun.shadow.needsUpdate = true;
    // Light haze on lower settings trims overdraw while keeping the horizon readable.
    scene.fog.density = high ? 0.0046 : level === 'medium' ? 0.0049 : 0.0054;
    scene.environmentIntensity = high ? 0.95 : 0.82;
  }

  function update(dt, time, camera) {
    sky.position.copy(camera.position);
    sky.material.uniforms.uTime.value = time;
    // Keep the sun/shadow frustum centred on the player so shadows stay crisp everywhere.
    sun.target.position.set(camera.position.x, terrainHeight(camera.position.x, camera.position.z), camera.position.z);
    sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 90);
    sun.target.updateMatrixWorld();
    sun.updateMatrixWorld();
    stars.position.copy(camera.position);
    planet.rotation.y += dt * 0.006;
    planet.userData.ring.rotation.z += dt * 0.012;
    for (const c of cloudsDrift) {
      c.obj.position.x = c.baseX + Math.sin(time * 0.012 + c.baseX * 0.05) * 14 + time * 0.22;
    }
    for (const n of nodes) {
      const pulse = 0.52 + Math.sin(time * 2.2 + n.x) * 0.2;
      n.ringMat.opacity = n.occupiedBy ? 0.24 : pulse;
      n.ringMat2.opacity = (n.occupiedBy ? 0.1 : pulse * 0.5);
      n.ring.rotation.z = time * 0.25;
      n.ring2.rotation.z = -time * 0.35;
      n.beaconTip.position.y = 2.98 + Math.sin(time * 2.6 + n.z) * 0.07;
      n.beaconTip.rotation.y = time * 1.4;
      n.beaconMat.opacity = n.occupiedBy ? 0.26 : 0.62 + Math.sin(time * 2.2 + n.x) * 0.16;
    }
    // pollen drift
    const arr = sporeGeo.attributes.position.array;
    for (let i = 0; i < sporeCount; i++) {
      const [bx, by, bz, ph, sp] = sporeBase[i];
      arr[i * 3] = bx + Math.sin(time * 0.22 * sp + ph) * 0.9;
      arr[i * 3 + 1] = by + Math.sin(time * 0.5 * sp + ph * 2) * 0.55;
      arr[i * 3 + 2] = bz + Math.cos(time * 0.18 * sp + ph) * 0.9;
    }
    sporeGeo.attributes.position.needsUpdate = true;
    // critters loop
    for (const c of critters) {
      const u = c.userData;
      u.ang += dt * u.speed;
      const x = u.cx + Math.cos(u.ang) * u.radius, z = u.cz + Math.sin(u.ang) * u.radius;
      const y = terrainHeight(x, z) + u.height + Math.sin(time * 1.3 + u.phase) * 0.6;
      c.position.set(x, y, z);
      c.rotation.y = -u.ang + (u.speed > 0 ? 0 : Math.PI);
      const flap = Math.sin(time * 9 + u.phase) * 0.55;
      u.wl.rotation.z = 0.25 + flap; u.wr.rotation.z = -0.25 - flap;
    }
  }

  return { sky, planet, stars, sun, hemi, terrain, nodes, spires: [], critters, environment, update, setQuality };
}
