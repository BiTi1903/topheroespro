import * as THREE from "three";

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

// Deterministic fast value noise for procedural textures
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

function fbm(x: number, y: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

function configureTexture(tex: THREE.CanvasTexture, repeatX: number, repeatY: number, isColor = true) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-detail desert sand albedo + wind-ripple bump map
 */
export function createSandTextures(repeat = 18): PBRTextureSet {
  const size = 256;
  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const actx = albedoCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d")!;

  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = fbm(u * 4.5, v * 4.5, 3) * 0.45;
      // Seamless wind ripples
      const ripple = Math.sin((v * 14 + u * 2 + warp * 2.2) * Math.PI * 2) * 0.5 + 0.5;
      const micro = hash2(x * 1.7, y * 1.7);
      const patch = fbm(u * 6, v * 6, 4);

      const h = ripple * 0.55 + patch * 0.30 + micro * 0.15;
      const idx = (y * size + x) * 4;

      // Warm golden-ochre desert palette with subtle shadow troughs
      const r = Math.min(255, Math.floor(194 + h * 46 + (micro - 0.5) * 14));
      const g = Math.min(255, Math.floor(144 + h * 42 + (micro - 0.5) * 10));
      const b = Math.min(255, Math.floor(84 + h * 34 + (micro - 0.5) * 8));

      aImg.data[idx] = r;
      aImg.data[idx + 1] = g;
      aImg.data[idx + 2] = b;
      aImg.data[idx + 3] = 255;

      const bv = Math.floor(Math.max(0, Math.min(255, h * 255)));
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }

  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(albedoCanvas), repeat, repeat, true),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), repeat, repeat, false),
  };
}

/**
 * Carved ashlar limestone / sandstone masonry for castles & ruins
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

  const bCanvas = document.createElement("canvas");
  bCanvas.width = size;
  bCanvas.height = size;
  const bctx = bCanvas.getContext("2d")!;

  actx.fillStyle = mortarHex;
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#202020";
  bctx.fillRect(0, 0, size, size);

  const baseColor = new THREE.Color(baseHex);
  const rows = 8;
  const rowH = size / rows;

  for (let row = 0; row < rows; row++) {
    const cols = 4;
    const colW = size / cols;
    const offset = (row % 2) * (colW * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * colW + offset + 2;
      const by = row * rowH + 2;
      const bw = colW - 4;
      const bh = rowH - 4;

      const shade = 0.88 + hash2(col + row * 13, row * 7) * 0.22;
      const c = baseColor.clone().multiplyScalar(shade);
      actx.fillStyle = `#${c.getHexString()}`;
      actx.fillRect(bx, by, bw, bh);

      // Subtle bevel highlight top/left
      actx.fillStyle = "rgba(255,255,255,0.14)";
      actx.fillRect(bx, by, bw, 2);
      actx.fillStyle = "rgba(0,0,0,0.14)";
      actx.fillRect(bx, by + bh - 2, bw, 2);

      const bumpShade = Math.floor(175 + hash2(col * 5, row * 11) * 65);
      bctx.fillStyle = `rgb(${bumpShade},${bumpShade},${bumpShade})`;
      bctx.fillRect(bx, by, bw, bh);
    }
  }

  // Weathering grain overlay
  for (let i = 0; i < 1600; i++) {
    const px = Math.floor(hash2(i, 1.3) * size);
    const py = Math.floor(hash2(i, 7.1) * size);
    const dark = hash2(i, 3.7) > 0.5;
    actx.fillStyle = dark ? "rgba(40,32,24,0.09)" : "rgba(255,250,235,0.08)";
    actx.fillRect(px, py, 2, 2);
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeatX, repeatY, true),
    bumpMap: configureTexture(new THREE.CanvasTexture(bCanvas), repeatX, repeatY, false),
  };
}

/**
 * Ornate scalloped roof shingles (teal royal palace / slate village roofs)
 */
export function createRoofTileTextures(baseHex = "#1e8f9e", trimHex = "#0f535e", repeat = 4): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;

  const bCanvas = document.createElement("canvas");
  bCanvas.width = size;
  bCanvas.height = size;
  const bctx = bCanvas.getContext("2d")!;

  actx.fillStyle = trimHex;
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#303030";
  bctx.fillRect(0, 0, size, size);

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

      actx.strokeStyle = "rgba(255,255,255,0.16)";
      actx.lineWidth = 1.5;
      actx.beginPath();
      actx.arc(cx, cy, colW * 0.48, 0.15 * Math.PI, 0.85 * Math.PI, false);
      actx.stroke();

      bctx.fillStyle = "#d8d8d8";
      bctx.beginPath();
      bctx.arc(cx, cy, colW * 0.48, 0, Math.PI, false);
      bctx.fill();
    }
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeat, repeat, true),
    bumpMap: configureTexture(new THREE.CanvasTexture(bCanvas), repeat, repeat, false),
  };
}

/**
 * Cobblestone / flagstone desert causeway texture
 */
export function createCobbleRoadTextures(repeatX = 2, repeatY = 22): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;

  const bCanvas = document.createElement("canvas");
  bCanvas.width = size;
  bCanvas.height = size;
  const bctx = bCanvas.getContext("2d")!;

  // Sandy mortar joints
  actx.fillStyle = "#b98d57";
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#333333";
  bctx.fillRect(0, 0, size, size);

  const rows = 6;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.45);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off + 4;
      const y = r * rh + 4;
      const w = cw - 8;
      const h = rh - 8;
      const shade = 0.85 + hash2(c * 11, r * 17) * 0.25;
      const rr = Math.min(255, Math.floor(168 * shade));
      const gg = Math.min(255, Math.floor(146 * shade));
      const bb = Math.min(255, Math.floor(118 * shade));
      actx.fillStyle = `rgb(${rr},${gg},${bb})`;
      actx.beginPath();
      actx.roundRect(x, y, w, h, 5);
      actx.fill();

      const bv = Math.floor(170 + hash2(c * 7, r * 3) * 65);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.beginPath();
      bctx.roundRect(x, y, w, h, 5);
      bctx.fill();
    }
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeatX, repeatY, true),
    bumpMap: configureTexture(new THREE.CanvasTexture(bCanvas), repeatX, repeatY, false),
  };
}

/**
 * Weathered wood bark / timber grain
 */
export function createWoodTextures(baseHex = "#5e3f27", repeat = 2): PBRTextureSet {
  const size = 256;
  const aCanvas = document.createElement("canvas");
  aCanvas.width = size;
  aCanvas.height = size;
  const actx = aCanvas.getContext("2d")!;

  const bCanvas = document.createElement("canvas");
  bCanvas.width = size;
  bCanvas.height = size;
  const bctx = bCanvas.getContext("2d")!;

  const base = new THREE.Color(baseHex);
  const aImg = actx.createImageData(size, size);
  const bImg = bctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const streak = fbm(u * 20, v * 3.5, 4);
      const idx = (y * size + x) * 4;
      const s = 0.72 + streak * 0.55;
      aImg.data[idx] = Math.min(255, Math.floor(base.r * 255 * s));
      aImg.data[idx + 1] = Math.min(255, Math.floor(base.g * 255 * s));
      aImg.data[idx + 2] = Math.min(255, Math.floor(base.b * 255 * s));
      aImg.data[idx + 3] = 255;

      const bv = Math.floor(streak * 255);
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;
    }
  }
  actx.putImageData(aImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(new THREE.CanvasTexture(aCanvas), repeat, repeat, true),
    bumpMap: configureTexture(new THREE.CanvasTexture(bCanvas), repeat, repeat, false),
  };
}

/**
 * Soft radial glow sprite texture (for torches, sun halo, cyan crystals, magic dust)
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
 * Procedural atmospheric Sky Dome with multi-stop gradient, sun disc, sun halo & painted fantasy clouds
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

        // Multi-stop atmospheric sky gradient
        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uZenith, smoothstep(0.24, 0.82, h));

        // Sun glow & crisp sun disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        sky += uSunColor * pow(sunDot, 7.0) * 0.38;
        sky += uSunColor * pow(sunDot, 48.0) * 0.55;
        sky += vec3(1.0, 0.97, 0.88) * smoothstep(0.9965, 0.9992, sunDot) * 1.1;

        // Layered painted sky clouds above horizon
        if (dir.y > 0.02 && uCloudDensity > 0.01) {
          vec2 uv = dir.xz / (dir.y + 0.22);
          float c1 = fbm(uv * 1.15 + vec2(uTime * 0.008, -uTime * 0.004));
          float c2 = fbm(uv * 2.4 - vec2(uTime * 0.012, 0.0));
          float cloudMask = smoothstep(0.48, 0.78, c1 * 0.7 + c2 * 0.3) * smoothstep(0.02, 0.18, dir.y) * smoothstep(0.92, 0.35, dir.y);
          vec3 cloudCol = mix(uCloudTint, uSunColor * 1.15, pow(sunDot, 3.0) * 0.55);
          sky = mix(sky, cloudCol, cloudMask * uCloudDensity);
        }

        // Optional subtle stars for twilight/overview skies
        if (uStarIntensity > 0.01 && dir.y > 0.08) {
          vec2 st = floor(dir.xz / (dir.y + 0.1) * 140.0);
          float star = step(0.994, hash(st)) * smoothstep(0.08, 0.38, dir.y);
          sky += vec3(0.95, 0.94, 1.0) * star * uStarIntensity;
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
 * Translucent Fresnel Energy Shield Dome (matches Top Heroes S1 blue protective dome)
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
        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.6);
        float pulse = 0.88 + 0.12 * sin(vLocalPos.y * 0.45 - uTime * 1.8);
        float alpha = clamp((fresnel * 0.85 + 0.06) * uOpacity * pulse, 0.0, 0.72);
        gl_FragColor = vec4(uColor * (0.9 + fresnel * 0.6), alpha);
      }
    `,
  });
}

/**
 * Create a lightweight procedural IBL environment map so gold, stone, and teal roofs have real specular reflections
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

  // Bright sun bounce patch
  const sunPatch = new THREE.Mesh(
    new THREE.SphereGeometry(5, 10, 10),
    new THREE.MeshBasicMaterial({ color: warm ? 0xfff3d4 : 0xd8ecff })
  );
  sunPatch.position.set(14, 15, 10);
  envScene.add(sunPatch);

  // Cool sky fill patch
  const fillPatch = new THREE.Mesh(
    new THREE.SphereGeometry(6, 10, 10),
    new THREE.MeshBasicMaterial({ color: warm ? 0x62a8d4 : 0x9978c4 })
  );
  fillPatch.position.set(-14, 12, -10);
  envScene.add(fillPatch);

  // Ground bounce
  const groundPatch = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshBasicMaterial({ color: warm ? 0x9a6b3b : 0x1c2838, side: THREE.DoubleSide })
  );
  groundPatch.rotation.x = Math.PI / 2;
  groundPatch.position.y = -10;
  envScene.add(groundPatch);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}
