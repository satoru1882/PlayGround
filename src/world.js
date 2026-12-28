import * as THREE from 'three';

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
  iron_ore: { rock: 0x46586b, rock2: 0x66798b, gem: 0xb9d2e8, emissive: 0x1e5c8c, ring: 0x7fdcff, glow: 0x6ecbff },
  copper_ore: { rock: 0x6b5446, rock2: 0x96755d, gem: 0xff9a4e, emissive: 0x6e2b08, ring: 0xffa24d, glow: 0xff9a4e },
  limestone: { rock: 0x817b6e, rock2: 0xbbb29d, gem: 0xf1e8cf, emissive: 0x403b2d, ring: 0xffe6a6, glow: 0xfff2d0 },
  coal: { rock: 0x282d34, rock2: 0x434a53, gem: 0xff7a2f, emissive: 0x7a2606, ring: 0xff8a3a, glow: 0xff7a2f },
};

function makeNode(def, index) {
  const pal = NODE_PALETTES[def.type];
  const rand = mulberry32(1337 + index * 71);
  const group = new THREE.Group();
  const y = terrainHeight(def.x, def.z);
  group.position.set(def.x, y, def.z);

  const rockMatA = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.9, metalness: 0.08, flatShading: true });
  const rockMatB = new THREE.MeshStandardMaterial({ color: pal.rock2, roughness: 0.82, metalness: 0.15, flatShading: true });
  const gemMat = new THREE.MeshStandardMaterial({
    color: pal.gem, emissive: new THREE.Color(pal.emissive), emissiveIntensity: 1.1,
    roughness: 0.22, metalness: 0.35, flatShading: true,
  });
  const rockGeoA = new THREE.DodecahedronGeometry(1, 0);
  const rockGeoB = new THREE.OctahedronGeometry(1, 0);
  const shardGeo = new THREE.OctahedronGeometry(0.5, 0);

  // base skirt
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.45, 0.3, 9), rockMatA);
  base.position.y = 0.02; base.rotation.y = rand() * 3; base.receiveShadow = true; base.castShadow = true;
  group.add(base);

  const rocks = [
    [-0.9, 0.55, 0.3, 1.15], [0.9, 0.5, -0.2, 1.0], [0.1, 0.75, -0.85, 1.05],
    [-0.55, 0.42, -0.95, 0.8], [0.95, 0.38, 0.85, 0.8], [-1.15, 0.32, 0.95, 0.65],
  ];
  for (const [x, sy, z, s] of rocks) {
    const m = new THREE.Mesh(rand() > 0.5 ? rockGeoA : rockGeoB, rand() > 0.45 ? rockMatA : rockMatB);
    m.position.set(x + (rand() - 0.5) * 0.25, sy * 0.72, z + (rand() - 0.5) * 0.25);
    m.scale.set(s * (0.95 + rand() * 0.3), sy * (1.1 + rand() * 0.4), s * (0.95 + rand() * 0.25));
    m.rotation.set(rand() * 2, rand() * 3, rand() * 1.4);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
  }
  // bright crystal / ore veins
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + rand() * 0.5;
    const r = 0.35 + rand() * 1.15;
    const shard = new THREE.Mesh(shardGeo, gemMat);
    const h = 0.55 + rand() * 0.95;
    shard.scale.set(0.35 + rand() * 0.35, h, 0.35 + rand() * 0.3);
    shard.position.set(Math.cos(a) * r, 0.55 + h * 0.28, Math.sin(a) * r);
    shard.rotation.set((rand() - 0.5) * 0.9, rand() * 3, (rand() - 0.5) * 0.9);
    shard.castShadow = true;
    group.add(shard);
  }

  // holographic claim ring on the ground
  const ringMat = new THREE.MeshBasicMaterial({
    color: pal.ring, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.55, 2.68, 64), ringMat);
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.16;
  group.add(ring);
  const ringMat2 = ringMat.clone(); ringMat2.opacity = 0.35;
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(2.86, 2.9, 48, 1, 0, Math.PI * 0.6), ringMat2);
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.17;
  group.add(ring2);

  // tall beacon light so nodes read from a distance
  const beaconMat = new THREE.MeshBasicMaterial({ color: pal.glow, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.5, 6), beaconMat);
  beacon.position.set(1.65, 2.15, -1.1);
  group.add(beacon);
  const beaconTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), beaconMat);
  beaconTip.position.set(1.65, 2.98, -1.1);
  group.add(beaconTip);

  return {
    id: def.id, type: def.type, purity: def.purity, x: def.x, z: def.z, y,
    group, ring, ringMat, ring2, ringMat2, beaconTip, beaconMat,
    occupiedBy: null, radius: 2.1,
  };
}

/* ------------------------------------------------------------------ */
/*  Sky, planet, clouds, sun                                           */
/* ------------------------------------------------------------------ */
function makeSky() {
  const geo = new THREE.SphereGeometry(460, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x1558b4) },
      uMid: { value: new THREE.Color(0x58aee6) },
      uHorizon: { value: new THREE.Color(0xf8dfb4) },
      uSun: { value: new THREE.Vector3(-0.52, 0.3, -0.7).normalize() },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vDir;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSun;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.2, h));
        col = mix(col, uTop, smoothstep(0.12, 0.7, h));
        float sd = max(dot(d, uSun), 0.0);
        col += vec3(1.0, 0.62, 0.32) * pow(sd, 6.0) * 0.32;
        col += vec3(1.0, 0.86, 0.65) * pow(sd, 140.0) * 0.8;
        col += vec3(1.0, 0.96, 0.86) * smoothstep(0.9992, 0.99965, sd) * 5.0;
        // below horizon fades into haze
        col = mix(col, vec3(0.72, 0.79, 0.78), smoothstep(0.0, -0.25, h));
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
  const geo = new THREE.SphereGeometry(20, 40, 28);
  const mat = new THREE.ShaderMaterial({
    fog: false, toneMapped: false, transparent: true, depthWrite: false,
    uniforms: {
      uA: { value: new THREE.Color(0x9dc6e4) },
      uB: { value: new THREE.Color(0x456f9b) },
      uC: { value: new THREE.Color(0xe7d2b6) },
    },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vL; varying vec3 vV;
      void main() {
        vL = normalize(position);
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vN; varying vec3 vL; varying vec3 vV;
      uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
      void main() {
        float bands = sin(vL.y * 13.0 + sin(vL.x * 4.0 + vL.z * 3.0) * 1.4) * 0.5 + 0.5;
        float swirl = sin(vL.y * 27.0 + vL.x * 7.0) * 0.5 + 0.5;
        vec3 base = mix(uB, uA, bands);
        base = mix(base, uC, smoothstep(0.72, 0.95, swirl) * 0.35);
        float diff = clamp(dot(normalize(vN), normalize(vec3(-0.55, 0.55, 0.65))), 0.0, 1.0);
        float rim = pow(1.0 - clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 2.4);
        vec3 col = base * (0.14 + 1.05 * diff) + vec3(0.55, 0.78, 1.0) * rim * 0.7;
        gl_FragColor = vec4(col, 0.96);
      }`,
  });
  const sphere = new THREE.Mesh(geo, mat);
  group.add(sphere);

  const ringGeo = new THREE.RingGeometry(26, 39, 80, 1);
  const ringMat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { uCol: { value: new THREE.Color(0xd7c9e8) } },
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec2 vP; uniform vec3 uCol;
      void main(){ float r = length(vP); float t = (r - 26.0) / 13.0;
        float band = 0.45 + 0.4 * sin(t * 34.0) + 0.15 * sin(t * 70.0);
        float edge = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.82, t);
        gl_FragColor = vec4(uCol, band * edge * 0.55); }`,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.set(-Math.PI / 2 + 0.42, 0.24, 0.32);
  group.add(ring);
  group.userData.sphere = sphere;
  group.userData.ring = ring;
  return group;
}

function makeCloudTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const blobs = [
    [70, 76, 56, 30], [118, 62, 62, 38], [166, 74, 56, 32], [100, 86, 74, 22],
    [142, 88, 52, 20], [52, 88, 34, 16], [200, 86, 34, 16],
  ];
  for (const [x, y, rx, ry] of blobs) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.55, 'rgba(255,250,240,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y);
    ctx.fillStyle = g; ctx.fillRect(x - rx, y - rx, rx * 2, rx * 2); ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGrassGeometry() {
  const pos = [], idx = [], nrm = [];
  const blades = 4;
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + 0.4;
    const dx = Math.cos(a), dz = Math.sin(a);
    const px = -dz, pz = dx;
    const w = 0.055, h = 0.42 + (b % 2) * 0.2;
    const bend = 0.12;
    const base = pos.length / 3;
    // two triangles forming a bent blade
    pos.push(-px * w, 0, -pz * w, px * w, 0, pz * w, px * w * 0.6 + dx * bend, h * 0.6, pz * w * 0.6 + dz * bend);
    pos.push(-px * w, 0, -pz * w, px * w * 0.6 + dx * bend, h * 0.6, pz * w * 0.6 + dz * bend, -px * w * 0.6 + dx * bend, h * 0.6, -pz * w * 0.6 + dz * bend);
    pos.push(-px * w * 0.6 + dx * bend, h * 0.6, -pz * w * 0.6 + dz * bend, px * w * 0.6 + dx * bend, h * 0.6, pz * w * 0.6 + dz * bend, dx * bend * 1.5, h, dz * bend * 1.5);
    for (let i = 0; i < 3; i++) {
      idx.push(base + i * 3, base + i * 3 + 1, base + i * 3 + 2);
      nrm.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}

function makeDetailTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d9e0cf'; ctx.fillRect(0, 0, 256, 256);
  const rand = mulberry32(991);
  for (let i = 0; i < 2600; i++) {
    const x = rand() * 256, y = rand() * 256, l = 4 + rand() * 10;
    const v = 150 + Math.floor(rand() * 105);
    ctx.strokeStyle = `rgba(${v - 15},${v},${v - 28},${0.25 + rand() * 0.35})`;
    ctx.lineWidth = 0.6 + rand();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 6, y - l); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(46, 46);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

function makeTerrain() {
  const size = 260, seg = 140;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cGrassA = new THREE.Color(0x3f7b3b), cGrassB = new THREE.Color(0x77a646);
  const cGold = new THREE.Color(0xb2b04e), cRock = new THREE.Color(0x8e8068), cMoss = new THREE.Color(0x2f6d4a);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const h = terrainHeight(x, z);
    pos.setY(i, h);
    const n = fbm(x * 0.055 + 5.1, z * 0.055 - 2.4, 3);
    const patch = fbm(x * 0.14 - 8.2, z * 0.14 + 6.3, 3);
    tmp.copy(cGrassA).lerp(cGrassB, smoothstep(0.3, 0.72, n));
    tmp.lerp(cMoss, smoothstep(0.55, 0.8, fbm(x * 0.11 + 21, z * 0.11 - 14, 2)) * 0.55);
    tmp.lerp(cGold, smoothstep(0.57, 0.78, patch) * 0.6);
    tmp.lerp(cRock, smoothstep(4, 14, h) * 0.92);
    const shade = 0.9 + (hash2(Math.floor(x * 3.1), Math.floor(z * 3.1)) - 0.5) * 0.16;
    colors[i * 3] = tmp.r * shade; colors[i * 3 + 1] = tmp.g * shade; colors[i * 3 + 2] = tmp.b * shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: makeDetailTexture(), roughness: 0.96, metalness: 0.0,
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
  const bodyGeo = new THREE.SphereGeometry(0.28, 8, 6);
  bodyGeo.scale(1.4, 0.8, 1.0);
  const wingGeo = new THREE.CircleGeometry(0.42, 6);
  wingGeo.rotateX(-Math.PI / 2);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffc24a, emissive: 0xff8a1a, emissiveIntensity: 0.6, roughness: 0.5 });
  const wingMat = new THREE.MeshBasicMaterial({ color: 0xffe4bf, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false });
  const rand = mulberry32(4242);
  for (let i = 0; i < 14; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(bodyGeo, bodyMat));
    const wl = new THREE.Mesh(wingGeo, wingMat); wl.position.x = -0.3; wl.rotation.z = 0.25; g.add(wl);
    const wr = new THREE.Mesh(wingGeo, wingMat); wr.position.x = 0.3; wr.rotation.z = -0.25; g.add(wr);
    g.scale.setScalar(0.7 + rand() * 0.6);
    const radius = 12 + rand() * 22, ang = rand() * Math.PI * 2;
    g.userData = { radius, ang, speed: (0.08 + rand() * 0.12) * (rand() > 0.5 ? 1 : -1), phase: rand() * 6, height: 2 + rand() * 4.5, cx: (rand() - 0.5) * 14, cz: (rand() - 0.5) * 14, wl, wr };
    scene.add(g); critters.push(g);
  }
  return critters;
}

/* ------------------------------------------------------------------ */
/*  World assembly                                                     */
/* ------------------------------------------------------------------ */
export function createWorld(scene) {
  const rand = mulberry32(20261228);

  // Sky + lighting
  const sky = makeSky();
  scene.add(sky);
  const planet = makePlanet();
  planet.position.set(38, 38, -310);
  scene.add(planet);

  // stars / sky dust specks for depth
  const starGeo = new THREE.BufferGeometry();
  const starPos = [];
  for (let i = 0; i < 160; i++) {
    const a = rand() * Math.PI * 2, e = 0.15 + rand() * 0.8, r = 420;
    starPos.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.1, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false, fog: false }));
  stars.renderOrder = -19; scene.add(stars);

  const hemi = new THREE.HemisphereLight(0xcfe7ff, 0x536132, 1.15);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xfff0dd, 0.22);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.7);
  sun.position.set(-32, 50, 30);
  sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -36; sun.shadow.camera.right = 36;
  sun.shadow.camera.top = 36; sun.shadow.camera.bottom = -36;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 130;
  sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.04;
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0x7ab8ff, 0.45);
  fill.position.set(25, 18, -24);
  scene.add(fill);

  scene.fog = new THREE.FogExp2(0xb9d3d8, 0.0052);
  scene.background = new THREE.Color(0x8fc2e2);

  // Clouds
  const cloudTex = makeCloudTexture();
  const clouds = [];
  const cloudData = [
    [-110, 72, -230, 92, 34], [70, 86, -270, 120, 42], [180, 66, -190, 74, 26],
    [-40, 95, -310, 140, 50], [-200, 80, -130, 80, 28], [130, 78, -120, 62, 22],
    [10, 110, -350, 100, 36], [-150, 100, -300, 110, 40],
  ];
  for (const [x, y, z, sx, sy] of cloudData) {
    const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.82, depthWrite: false, fog: false, color: 0xfff8ee });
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

  // Grass tufts
  {
    const COUNT = 1700;
    const geo = makeGrassGeometry();
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, side: THREE.DoubleSide });
    const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
    const dummy = new THREE.Object3D();
    const cols = [new THREE.Color(0x78a842), new THREE.Color(0x9fbe55), new THREE.Color(0x50883d), new THREE.Color(0xbcbf62), new THREE.Color(0x6a9b4a)];
    let placed = 0, guard = 0;
    while (placed < COUNT && guard++ < 12000) {
      const r = 3.6 + Math.pow(rand(), 0.72) * 40;
      const a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, r < 12 ? 0.6 : -0.4)) continue;
      // keep the landing path and build pads a little clearer
      if (Math.abs(x) < 2.6 && z > 0 && z < 14) continue;
      const s = 0.7 + rand() * 1.25;
      dummy.position.set(x, terrainHeight(x, z) - 0.02, z);
      dummy.rotation.set(0, rand() * 6.28, 0);
      dummy.scale.set(s, s * (0.8 + rand() * 0.7), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(placed, dummy.matrix);
      mesh.setColorAt(placed, cols[Math.floor(rand() * cols.length)]);
      placed++;
    }
    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  // Small glow pods + ferns
  {
    const podGeo = new THREE.OctahedronGeometry(0.2, 0);
    const podMat = new THREE.MeshStandardMaterial({ color: 0xb7fff0, emissive: 0x38e8d0, emissiveIntensity: 1.5, roughness: 0.3 });
    const pods = new THREE.InstancedMesh(podGeo, podMat, 70);
    const fernGeo = new THREE.IcosahedronGeometry(0.62, 0);
    const fernMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true });
    const ferns = new THREE.InstancedMesh(fernGeo, fernMat, 80);
    const dummy = new THREE.Object3D();
    const fcol = [new THREE.Color(0x2f7d62), new THREE.Color(0x3f8e58), new THREE.Color(0x6f9e46), new THREE.Color(0x446f9e), new THREE.Color(0x8759a8)];
    let pc = 0, fc = 0, guard = 0;
    while ((pc < 70 || fc < 80) && guard++ < 8000) {
      const r = 7 + Math.pow(rand(), 0.8) * 34, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 0.9)) continue;
      const y = terrainHeight(x, z);
      if (fc < 80 && rand() < 0.55) {
        const s = 0.55 + rand() * 0.9;
        dummy.position.set(x, y + 0.24 * s, z); dummy.rotation.set(rand(), rand() * 6, rand() * 0.4);
        dummy.scale.set(s * 1.25, s * 0.7, s * 1.25); dummy.updateMatrix();
        ferns.setMatrixAt(fc, dummy.matrix); ferns.setColorAt(fc, fcol[Math.floor(rand() * fcol.length)]); fc++;
      } else if (pc < 70) {
        const s = 0.6 + rand() * 0.9;
        dummy.position.set(x, y + 0.38 * s, z); dummy.rotation.set(rand() * 0.5, rand() * 6, rand() * 0.4); dummy.scale.setScalar(s); dummy.updateMatrix();
        pods.setMatrixAt(pc, dummy.matrix); pc++;
      }
    }
    ferns.count = fc; pods.count = pc;
    ferns.instanceMatrix.needsUpdate = true; if (ferns.instanceColor) ferns.instanceColor.needsUpdate = true;
    pods.instanceMatrix.needsUpdate = true;
    ferns.castShadow = false; ferns.receiveShadow = true;
    ferns.frustumCulled = false; pods.frustumCulled = false;
    scene.add(ferns); scene.add(pods);
  }

  // Boulders
  {
    const COUNT = 95;
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    const rocks = new THREE.InstancedMesh(geo, mat, COUNT);
    const cols = [new THREE.Color(0x77766b), new THREE.Color(0x928b7d), new THREE.Color(0x5f6a6d), new THREE.Color(0xa09179), new THREE.Color(0x6f7a68)];
    const dummy = new THREE.Object3D();
    let placed = 0, guard = 0;
    while (placed < COUNT && guard++ < 5000) {
      const r = 8.5 + Math.pow(rand(), 0.8) * 42, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 1.2)) continue;
      const s = 0.35 + Math.pow(rand(), 1.6) * 1.8;
      dummy.position.set(x, terrainHeight(x, z) + s * 0.28, z);
      dummy.rotation.set(rand() * 3, rand() * 6, rand() * 3);
      dummy.scale.set(s * (0.8 + rand() * 0.6), s * (0.55 + rand() * 0.5), s * (0.8 + rand() * 0.6));
      dummy.updateMatrix(); rocks.setMatrixAt(placed, dummy.matrix); rocks.setColorAt(placed, cols[Math.floor(rand() * cols.length)]); placed++;
    }
    rocks.count = placed; rocks.castShadow = true; rocks.receiveShadow = true; rocks.frustumCulled = false;
    rocks.instanceMatrix.needsUpdate = true; if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    scene.add(rocks);
  }

  // Trees: bulb trees + tall conifers, framing the landing zone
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
    while (trees.length < 58 && guard++ < 1000) {
      const r = 28 + rand() * 40, a = rand() * Math.PI * 2;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!isFree(x, z, 2.0)) continue;
      trees.push({ x, z, s: 0.85 + rand() * 0.7, kind: rand() < 0.48 ? 0 : 1, hue: rand() });
    }
    const bulb = trees.filter(t => t.kind === 0), pine = trees.filter(t => t.kind === 1);
    const dummy = new THREE.Object3D();

    if (bulb.length) {
      const trunkGeo = new THREE.CylinderGeometry(0.17, 0.28, 3.2, 6); trunkGeo.translate(0, 1.6, 0);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x56422f, roughness: 0.95 });
      const canopyGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, flatShading: true });
      const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, bulb.length);
      const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, bulb.length);
      const bcol = [new THREE.Color(0x2f8c75), new THREE.Color(0x3b9b57), new THREE.Color(0x7a58b0), new THREE.Color(0x4a7db2), new THREE.Color(0xb4569a)];
      const weights = [0.3, 0.28, 0.17, 0.15, 0.1];
      const pickCol = (h) => { let acc = 0; for (let i = 0; i < weights.length; i++) { acc += weights[i]; if (h < acc) return bcol[i]; } return bcol[0]; };
      bulb.forEach((t, i) => {
        const y = terrainHeight(t.x, t.z);
        dummy.position.set(t.x, y, t.z); dummy.rotation.set(0, t.hue * 6.28, 0); dummy.scale.set(t.s, t.s, t.s); dummy.updateMatrix();
        trunks.setMatrixAt(i, dummy.matrix);
        dummy.position.set(t.x, y + 3.3 * t.s, t.z); dummy.rotation.set(t.hue * 2, t.hue * 6, 0.12); dummy.scale.set(t.s * 1.16, t.s * 1.28, t.s * 1.08); dummy.updateMatrix();
        canopies.setMatrixAt(i, dummy.matrix); canopies.setColorAt(i, pickCol(t.hue));
      });
      trunks.castShadow = true; trunks.receiveShadow = true; canopies.castShadow = true; canopies.receiveShadow = true;
      trunks.frustumCulled = false; canopies.frustumCulled = false;
      trunks.instanceMatrix.needsUpdate = true; canopies.instanceMatrix.needsUpdate = true; canopies.instanceColor.needsUpdate = true;
      scene.add(trunks, canopies);
    }
    if (pine.length) {
      const trunkGeo = new THREE.CylinderGeometry(0.14, 0.24, 4.8, 6); trunkGeo.translate(0, 2.4, 0);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3a2e, roughness: 0.95 });
      const coneGeo = new THREE.ConeGeometry(1.55, 2.9, 7);
      const coneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, flatShading: true });
      const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pine.length);
      const layers = [new THREE.InstancedMesh(coneGeo, coneMat, pine.length), new THREE.InstancedMesh(coneGeo, coneMat, pine.length), new THREE.InstancedMesh(coneGeo, coneMat, pine.length)];
      const pcol = [new THREE.Color(0x2d6e52), new THREE.Color(0x357b60), new THREE.Color(0x4e8a54), new THREE.Color(0x2b6070)];
      const layerY = [3.5, 4.9, 6.1], layerS = [1.0, 0.78, 0.54];
      pine.forEach((t, i) => {
        const y = terrainHeight(t.x, t.z);
        dummy.position.set(t.x, y, t.z); dummy.rotation.set(0, t.hue * 6.28, 0); dummy.scale.set(t.s, t.s, t.s); dummy.updateMatrix();
        trunks.setMatrixAt(i, dummy.matrix);
        for (let l = 0; l < 3; l++) {
          dummy.position.set(t.x, y + layerY[l] * t.s, t.z); dummy.rotation.set(0, t.hue * 5 + l, 0); dummy.scale.set(t.s * layerS[l] * 1.12, t.s * layerS[l], t.s * layerS[l] * 1.12); dummy.updateMatrix();
          layers[l].setMatrixAt(i, dummy.matrix); layers[l].setColorAt(i, pcol[(i + l) % pcol.length]);
        }
      });
      for (const m of [trunks, ...layers]) {
        m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true; scene.add(m);
      }
    }
  }

  // Distant sandstone spires and ridge silhouettes
  {
    const matA = new THREE.MeshStandardMaterial({ color: 0x8a7f70, roughness: 0.98, flatShading: true });
    const matB = new THREE.MeshStandardMaterial({ color: 0x6f7772, roughness: 0.98, flatShading: true });
    const matC = new THREE.MeshStandardMaterial({ color: 0x9a886d, roughness: 0.98, flatShading: true });
    const geo = new THREE.ConeGeometry(1, 1, 5, 3);
    // roughen geometry
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      if (Math.abs(y) < 0.49) { p.setX(i, p.getX(i) * (0.86 + rand() * 0.3)); p.setZ(i, p.getZ(i) * (0.86 + rand() * 0.3)); }
    }
    geo.computeVertexNormals();
    const spires = [
      [-58, -74, 7, 30], [-38, -92, 9, 24], [-78, -50, 6, 25], [58, -84, 8, 34],
      [80, -50, 6, 27], [22, -104, 10, 26], [-12, -112, 8, 23], [102, 8, 8, 31],
      [-103, 6, 10, 36], [88, 52, 7, 25], [-86, 60, 9, 29], [18, 104, 9, 26],
    ];
    spires.forEach(([x, z, r, h], i) => {
      const m = new THREE.Mesh(geo, [matA, matB, matC][i % 3]);
      m.scale.set(r, h, r * (0.8 + rand() * 0.3));
      m.position.set(x, terrainHeight(x, z) + h * 0.5 - 2.5, z);
      m.rotation.y = rand() * 6;
      scene.add(m);
    });
  }

  // Floating spores
  const sporeCount = 90;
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
    size: 0.17, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
  }));
  scene.add(spores);

  const critters = makeCritters(scene);

  const cloudsDrift = clouds.map(c => ({ obj: c, baseX: c.position.x }));

  function update(dt, time, camera) {
    sky.position.copy(camera.position);
    stars.position.copy(camera.position);
    planet.rotation.y += dt * 0.006;
    planet.userData.ring.rotation.z += dt * 0.012;
    for (const c of cloudsDrift) {
      c.obj.position.x = c.baseX + Math.sin(time * 0.012 + c.baseX * 0.05) * 18 + time * 0.25;
    }
    for (const n of nodes) {
      const pulse = 0.55 + Math.sin(time * 2.2 + n.x) * 0.22;
      n.ringMat.opacity = n.occupiedBy ? 0.26 : pulse;
      n.ringMat2.opacity = (n.occupiedBy ? 0.12 : pulse * 0.55);
      n.ring.rotation.z = time * 0.25;
      n.ring2.rotation.z = -time * 0.35;
      n.beaconTip.position.y = 2.98 + Math.sin(time * 2.6 + n.z) * 0.07;
      n.beaconTip.rotation.y = time * 1.4;
      n.beaconMat.opacity = n.occupiedBy ? 0.3 : 0.72 + Math.sin(time * 2.2 + n.x) * 0.18;
    }
    // spores drift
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

  return { sky, planet, stars, sun, hemi, terrain, nodes, spires: [], critters, update };
}
