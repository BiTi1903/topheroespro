import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, octaves = 5): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

function configureTexture(
  tex: THREE.CanvasTexture,
  repeatX: number,
  repeatY: number,
  isColor = true
): THREE.CanvasTexture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Convert a float heightfield [0..1] into a crisp RGB tangent-space Normal Map using a Sobel kernel
 */
function buildNormalMapFromHeight(
  height: Float32Array,
  size: number,
  strength: number,
  repeatX: number,
  repeatY: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);

  const sample = (x: number, y: number) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return height[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.hypot(dx, dy, dz);

      const idx = (y * size + x) * 4;
      img.data[idx] = Math.floor((-dx * invLen * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor((-dy * invLen * 0.5 + 0.5) * 255);
      img.data[idx + 2] = Math.floor((dz * invLen * 0.5 + 0.5) * 255);
      img.data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, false);
}

/**
 * 512x512 High-Detail Desert Sand PBR (Multi-scale wind ripples + fine silica sparkle + RGB NormalMap)
 */
export function createSandTextures(repeat = 22): PBRTextureSet {
  const size = 512;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;
  const aImg = actx.createImageData(size, size);

  const rCanvas = document.createElement("canvas");
  rCanvas.width = size;
  rCanvas.height = size;
  const rctx = rCanvas.getContext("2d")!;
  const rImg = rctx.createImageData(size, size);

  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;

      const warp = fbm(u * 5.0, v * 5.0, 4) * 0.55;
      // Primary sculpted wind ripples (asymmetric sharp ridge crests!)
      const phase1 = (v * 18 + u * 3 + warp * 2.4) * Math.PI * 2;
      const ripple1 = Math.pow(Math.sin(phase1) * 0.5 + 0.5, 0.72);
      // Secondary finer cross-ripples
      const phase2 = (v * 42 - u * 6 + warp * 3.1) * Math.PI * 2;
      const ripple2 = Math.sin(phase2) * 0.5 + 0.5;
      // Macro dune patch color & micro mineral grain
      const patch = fbm(u * 7.5, v * 7.5, 4);
      const grain = hash2(x * 1.9, y * 1.9);
      const pebble = hash2(Math.floor(x / 3), Math.floor(y / 3)) > 0.992 ? 0.25 : 0;

      const h = ripple1 * 0.52 + ripple2 * 0.14 + patch * 0.22 + grain * 0.12 + pebble;
      heights[y * size + x] = h;

      const idx = (y * size + x) * 4;
      // Rich warm golden-sandstone palette with darker ochre shadow troughs
      const crest = ripple1 * 0.65 + patch * 0.35;
      const r = Math.min(255, Math.max(0, Math.floor(178 + crest * 64 + (grain - 0.5) * 20 - pebble * 80)));
      const g = Math.min(255, Math.max(0, Math.floor(130 + crest * 58 + (grain - 0.5) * 16 - pebble * 70)));
      const b = Math.min(255, Math.max(0, Math.floor(74 + crest * 44 + (grain - 0.5) * 12 - pebble * 50)));

      aImg.data[idx] = r;
      aImg.data[idx + 1] = g;
      aImg.data[idx + 2] = b;
      aImg.data[idx + 3] = 255;

      // Subtle silica sand sparkle in roughness map
      const sparkle = grain > 0.965 ? 95 : Math.floor(205 + (1 - crest) * 38);
      rImg.data[idx] = sparkle;
      rImg.data[idx + 1] = sparkle;
      rImg.data[idx + 2] = sparkle;
      rImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeat, repeat, true),
    normalMap: buildNormalMapFromHeight(heights, size, 3.2, repeat, repeat),
    roughnessMap: configureTexture(new THREE.CanvasTexture(rCanvas), repeat, repeat, false),
  };
}

/**
 * Stratified Sedimentary Desert Rock / Cliff PBR with cracks, strata layers & RGB NormalMap
 */
export function createRockTextures(baseHex = "#9c663b", repeat = 2): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;
  const aImg = actx.createImageData(size, size);
  const heights = new Float32Array(size * size);
  const base = new THREE.Color(baseHex);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = fbm(u * 4, v * 4, 4) * 0.28;
      // Sedimentary horizontal strata bands
      const strata = Math.sin((v * 14 + warp * 4) * Math.PI * 2) * 0.5 + 0.5;
      const crag = fbm(u * 10, v * 10, 5);
      const crack = Math.abs(fbm(u * 16 + 3.1, v * 16 + 7.4, 3) - 0.5);
      const crackMask = crack < 0.035 ? 0.35 : 1.0;
      const grit = hash2(x * 1.3, y * 1.3);

      const h = (strata * 0.38 + crag * 0.46 + grit * 0.16) * crackMask;
      heights[y * size + x] = h;

      const idx = (y * size + x) * 4;
      const shade = (0.58 + h * 0.65) * crackMask;
      // Dusty sand tint settling in horizontal ledges
      const dust = strata > 0.78 ? 0.16 : 0;
      aImg.data[idx] = Math.min(255, Math.floor((base.r * shade + dust * 0.85) * 255));
      aImg.data[idx + 1] = Math.min(255, Math.floor((base.g * shade + dust * 0.68) * 255));
      aImg.data[idx + 2] = Math.min(255, Math.floor((base.b * shade + dust * 0.45) * 255));
      aImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeat, repeat, true),
    normalMap: buildNormalMapFromHeight(heights, size, 4.5, repeat, repeat),
  };
}

/**
 * Deeply Fissured Sun-Bleached Ancient Tree Bark PBR with RGB NormalMap
 */
export function createBarkTextures(baseHex = "#5c422c", repeatX = 2, repeatY = 3): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;
  const aImg = actx.createImageData(size, size);
  const heights = new Float32Array(size * size);
  const base = new THREE.Color(baseHex);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const twist = fbm(u * 4, v * 3, 3) * 0.15;
      const ridge = Math.sin((u * 18 + twist * 5) * Math.PI * 2) * 0.5 + 0.5;
      const fiber = fbm(u * 28, v * 5, 4);
      const micro = hash2(x, y);

      const h = Math.pow(ridge, 0.75) * 0.55 + fiber * 0.35 + micro * 0.1;
      heights[y * size + x] = h;

      const idx = (y * size + x) * 4;
      const shade = 0.48 + h * 0.78;
      // Bleached desert wood highlights on outer ridges
      const bleach = h > 0.72 ? 0.12 : 0;
      aImg.data[idx] = Math.min(255, Math.floor((base.r * shade + bleach) * 255));
      aImg.data[idx + 1] = Math.min(255, Math.floor((base.g * shade + bleach * 0.92) * 255));
      aImg.data[idx + 2] = Math.min(255, Math.floor((base.b * shade + bleach * 0.8) * 255));
      aImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeatX, repeatY, true),
    normalMap: buildNormalMapFromHeight(heights, size, 4.8, repeatX, repeatY),
  };
}

/**
 * Pleated Saguaro Cactus Skin PBR (vertical ribs + spine areoles + RGB NormalMap)
 */
export function createCactusTextures(): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;
  const aImg = actx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      // 14 deep vertical pleats around circumference
      const pleat = Math.cos(u * 14 * Math.PI * 2) * 0.5 + 0.5;
      const areole = pleat > 0.92 && Math.sin(v * 28 * Math.PI * 2) > 0.86 ? 1 : 0;
      const mottling = fbm(u * 8, v * 8, 3);

      const h = Math.pow(pleat, 0.8) * 0.78 + mottling * 0.14 + areole * 0.25;
      heights[y * size + x] = h;

      const idx = (y * size + x) * 4;
      if (areole) {
        // Pale desert spine cluster dots along rib crests
        aImg.data[idx] = 212;
        aImg.data[idx + 1] = 202;
        aImg.data[idx + 2] = 165;
      } else {
        const shade = 0.65 + pleat * 0.42 + (mottling - 0.5) * 0.16;
        aImg.data[idx] = Math.min(255, Math.floor(64 * shade));
        aImg.data[idx + 1] = Math.min(255, Math.floor(114 * shade));
        aImg.data[idx + 2] = Math.min(255, Math.floor(62 * shade));
      }
      aImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), 1, 2, true),
    normalMap: buildNormalMapFromHeight(heights, size, 4.2, 1, 2),
  };
}

/**
 * Carved Ashlar Limestone / Sandstone Masonry PBR with RGB NormalMap
 */
export function createStoneMasonryTextures(
  baseHex = "#dfd8c8",
  mortarHex = "#8c8270",
  repeatX = 3,
  repeatY = 3
): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;
  const heights = new Float32Array(size * size);

  actx.fillStyle = mortarHex;
  actx.fillRect(0, 0, size, size);

  const baseColor = new THREE.Color(baseHex);
  const rows = 8;
  const rowH = size / rows;

  for (let row = 0; row < rows; row++) {
    const cols = 4;
    const colW = size / cols;
    const offset = (row % 2) * (colW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = Math.floor(col * colW + offset + 2);
      const by = Math.floor(row * rowH + 2);
      const bw = Math.floor(colW - 4);
      const bh = Math.floor(rowH - 4);

      const shade = 0.86 + hash2(col + row * 13, row * 7) * 0.24;
      const c = baseColor.clone().multiplyScalar(shade);
      actx.fillStyle = `#${c.getHexString()}`;
      actx.fillRect(bx, by, bw, bh);

      actx.fillStyle = "rgba(255,255,255,0.16)";
      actx.fillRect(bx, by, bw, 2);
      actx.fillStyle = "rgba(0,0,0,0.16)";
      actx.fillRect(bx, by + bh - 2, bw, 2);

      const blockH = 0.72 + hash2(col * 5, row * 11) * 0.22;
      for (let py = Math.max(0, by); py < Math.min(size, by + bh); py++) {
        for (let px = Math.max(0, bx); px < Math.min(size, bx + bw); px++) {
          const edge = Math.min(px - bx, bx + bw - 1 - px, py - by, by + bh - 1 - py);
          const bevel = Math.min(1, edge / 3.0);
          heights[py * size + px] = blockH * (0.55 + bevel * 0.45) + (hash2(px, py) - 0.5) * 0.08;
        }
      }
    }
  }

  for (let i = 0; i < 1800; i++) {
    const px = Math.floor(hash2(i, 1.3) * size);
    const py = Math.floor(hash2(i, 7.1) * size);
    actx.fillStyle = hash2(i, 3.7) > 0.5 ? "rgba(40,32,24,0.1)" : "rgba(255,250,235,0.08)";
    actx.fillRect(px, py, 2, 2);
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeatX, repeatY, true),
    normalMap: buildNormalMapFromHeight(heights, size, 3.6, repeatX, repeatY),
  };
}

/**
 * Ornate Scalloped Roof Shingles PBR with RGB NormalMap
 */
export function createRoofTileTextures(baseHex = "#1e8f9e", trimHex = "#0f535e", repeat = 4): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;

  const hCanvas = document.createElement("canvas");
  hCanvas.width = size;
  hCanvas.height = size;
  const hctx = hCanvas.getContext("2d")!;

  actx.fillStyle = trimHex;
  actx.fillRect(0, 0, size, size);
  hctx.fillStyle = "#282828";
  hctx.fillRect(0, 0, size, size);

  const baseColor = new THREE.Color(baseHex);
  const rows = 8;
  const cols = 8;
  const rowH = size / rows;
  const colW = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const cx = c * colW + offset + colW * 0.5;
      const cy = r * rowH + rowH * 0.45;
      const shade = 0.88 + hash2(c * 3, r * 5) * 0.24;
      const col = baseColor.clone().multiplyScalar(shade);

      actx.fillStyle = `#${col.getHexString()}`;
      actx.beginPath();
      actx.arc(cx, cy, colW * 0.52, 0, Math.PI, false);
      actx.lineTo(cx - colW * 0.52, cy - rowH * 0.55);
      actx.lineTo(cx + colW * 0.52, cy - rowH * 0.55);
      actx.closePath();
      actx.fill();

      actx.strokeStyle = "rgba(255,255,255,0.18)";
      actx.lineWidth = 1.5;
      actx.beginPath();
      actx.arc(cx, cy, colW * 0.48, 0.15 * Math.PI, 0.85 * Math.PI, false);
      actx.stroke();

      hctx.fillStyle = "#dadada";
      hctx.beginPath();
      hctx.arc(cx, cy, colW * 0.48, 0, Math.PI, false);
      hctx.fill();
    }
  }

  const hData = hctx.getImageData(0, 0, size, size).data;
  const heights = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) heights[i] = hData[i * 4] / 255;

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeat, repeat, true),
    normalMap: buildNormalMapFromHeight(heights, size, 3.0, repeat, repeat),
  };
}

/**
 * Weathered Desert Flagstone / Cobblestone Causeway PBR with sand-drifted joints & RGB NormalMap
 */
export function createCobbleRoadTextures(repeatX = 2, repeatY = 16): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;

  const hCanvas = document.createElement("canvas");
  hCanvas.width = size;
  hCanvas.height = size;
  const hctx = hCanvas.getContext("2d")!;

  // Warm sand drifted into joints
  actx.fillStyle = "#c99c62";
  actx.fillRect(0, 0, size, size);
  hctx.fillStyle = "#262626";
  hctx.fillRect(0, 0, size, size);

  const rows = 6;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.48);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off + 4;
      const y = r * rh + 4;
      const w = cw - 8;
      const h = rh - 8;
      const shade = 0.82 + hash2(c * 11, r * 17) * 0.3;
      const rr = Math.min(255, Math.floor(174 * shade));
      const gg = Math.min(255, Math.floor(152 * shade));
      const bb = Math.min(255, Math.floor(122 * shade));
      actx.fillStyle = `rgb(${rr},${gg},${bb})`;
      actx.beginPath();
      actx.roundRect(x, y, w, h, 6);
      actx.fill();

      // Subtle highlight edge
      actx.strokeStyle = "rgba(255,244,220,0.22)";
      actx.lineWidth = 1.5;
      actx.stroke();

      const bv = Math.floor(185 + hash2(c * 7, r * 3) * 60);
      hctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      hctx.beginPath();
      hctx.roundRect(x + 1, y + 1, w - 2, h - 2, 5);
      hctx.fill();
    }
  }

  const hData = hctx.getImageData(0, 0, size, size).data;
  const heights = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) {
    heights[i] = hData[i * 4] / 255 + (hash2(i % size, Math.floor(i / size)) - 0.5) * 0.06;
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeatX, repeatY, true),
    normalMap: buildNormalMapFromHeight(heights, size, 4.2, repeatX, repeatY),
  };
}

/**
 * Weathered Timber Wood PBR with RGB NormalMap
 */
export function createWoodTextures(baseHex = "#634227", repeat = 2): PBRTextureSet {
  return createBarkTextures(baseHex, repeat, repeat);
}

/**
 * Soft radial glow sprite texture
 */
export function createGlowSpriteTexture(innerHex: string, outerHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.32, outerHex);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Atmospheric Fantasy Sky Dome Shader (multi-stop gradient, sun disc + corona, layered clouds, optional aurora & stars)
 */
export interface SkyDomeOptions {
  zenithColor: string;
  midColor: string;
  horizonColor: string;
  sunColor: string;
  sunDirection: THREE.Vector3;
  cloudTint: string;
  cloudDensity?: number;
  starIntensity?: number;
  auroraIntensity?: number;
}

export function createSkyDome(opts: SkyDomeOptions): { mesh: THREE.Mesh; uniforms: Record<string, THREE.IUniform> } {
  const uniforms: Record<string, THREE.IUniform> = {
    uZenith: { value: new THREE.Color(opts.zenithColor) },
    uMid: { value: new THREE.Color(opts.midColor) },
    uHorizon: { value: new THREE.Color(opts.horizonColor) },
    uSunColor: { value: new THREE.Color(opts.sunColor) },
    uSunDir: { value: opts.sunDirection.clone().normalize() },
    uCloudTint: { value: new THREE.Color(opts.cloudTint) },
    uCloudDensity: { value: opts.cloudDensity ?? 0.55 },
    uStarIntensity: { value: opts.starIntensity ?? 0.0 },
    uAuroraIntensity: { value: opts.auroraIntensity ?? 0.0 },
    uTime: { value: 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec3 uCloudTint;
      uniform float uCloudDensity;
      uniform float uStarIntensity;
      uniform float uAuroraIntensity;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.03 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uZenith, smoothstep(0.24, 0.82, h));

        // Sun glow, atmospheric scatter & sun disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        sky += uSunColor * pow(sunDot, 6.0) * 0.42;
        sky += uSunColor * pow(sunDot, 42.0) * 0.58;
        sky += vec3(1.0, 0.98, 0.90) * smoothstep(0.9965, 0.9992, sunDot) * 1.25;

        // Optional shimmering Arctic Aurora ribbons (S2)
        if (uAuroraIntensity > 0.01 && dir.y > 0.1) {
          vec2 auv = dir.xz / (dir.y + 0.35);
          float wave = sin(auv.x * 3.5 + uTime * 0.25 + fbm(auv * 2.0) * 2.8);
          float ribbon = smoothstep(0.55, 0.98, wave * 0.5 + 0.5) * smoothstep(0.12, 0.36, dir.y) * smoothstep(0.85, 0.4, dir.y);
          vec3 auroraCol = mix(vec3(0.25, 0.92, 0.78), vec3(0.42, 0.65, 1.0), sin(auv.y * 2.0) * 0.5 + 0.5);
          sky += auroraCol * ribbon * uAuroraIntensity * 0.55;
        }

        // Layered sunlit clouds
        if (dir.y > 0.02 && uCloudDensity > 0.01) {
          vec2 uv = dir.xz / (dir.y + 0.22);
          float c1 = fbm(uv * 1.15 + vec2(uTime * 0.008, -uTime * 0.004));
          float c2 = fbm(uv * 2.5 - vec2(uTime * 0.012, 0.0));
          float cloudMask = smoothstep(0.46, 0.78, c1 * 0.68 + c2 * 0.32) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.92, 0.35, dir.y);
          vec3 cloudCol = mix(uCloudTint, uSunColor * 1.18, pow(sunDot, 3.0) * 0.6);
          sky = mix(sky, cloudCol, cloudMask * uCloudDensity);
        }

        // Optional twinkling starfield
        if (uStarIntensity > 0.01 && dir.y > 0.08) {
          vec2 st = floor(dir.xz / (dir.y + 0.1) * 150.0);
          float star = step(0.9935, hash(st)) * smoothstep(0.08, 0.38, dir.y);
          sky += vec3(0.95, 0.95, 1.0) * star * uStarIntensity;
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(280, 32, 20), mat);
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

/**
 * Translucent Fresnel Energy Shield Dome
 */
export function createFresnelDomeMaterial(colorHex = "#6eeeff", opacity = 0.42): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.5);
        float pulse = 0.88 + 0.12 * sin(vLocalPos.y * 0.45 - uTime * 1.8);
        float alpha = clamp((fresnel * 0.88 + 0.05) * uOpacity * pulse, 0.0, 0.72);
        gl_FragColor = vec4(uColor * (0.92 + fresnel * 0.65), alpha);
      }
    `,
  });
}

/**
 * Procedural PMREM IBL Environment Map for realistic metallic & stone specular bounce
 */
export function createFantasyEnvironmentMap(renderer: THREE.WebGLRenderer, warm = true): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  const skyGeo = new THREE.SphereGeometry(30, 16, 12);
  const skyMat = new THREE.MeshBasicMaterial({
    color: warm ? 0xf2c98a : 0x456b96,
    side: THREE.BackSide,
  });
  envScene.add(new THREE.Mesh(skyGeo, skyMat));

  const sunPatch = new THREE.Mesh(
    new THREE.SphereGeometry(5, 10, 10),
    new THREE.MeshBasicMaterial({ color: warm ? 0xfff5dc : 0xd8ecff })
  );
  sunPatch.position.set(14, 15, 10);
  envScene.add(sunPatch);

  const fillPatch = new THREE.Mesh(
    new THREE.SphereGeometry(6, 10, 10),
    new THREE.MeshBasicMaterial({ color: warm ? 0x5ea8d6 : 0x9978c4 })
  );
  fillPatch.position.set(-14, 12, -10);
  envScene.add(fillPatch);

  const groundPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshBasicMaterial({ color: warm ? 0x9e6c38 : 0x1c2838, side: THREE.DoubleSide })
  );
  groundPatch.rotation.x = Math.PI / 2;
  groundPatch.position.y = -10;
  envScene.add(groundPatch);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}
