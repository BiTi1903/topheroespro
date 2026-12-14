import { createCanvas } from "@napi-rs/canvas";
const { sin, cos, PI, abs, pow, min, max, floor, sqrt, exp, atan2 } = Math;
const tau = 2 * PI,
  clamp = (x) => max(0, min(x, 1));
const mix = (a, b, v) => a + (b - a) * v,
  sq = (v) => v * v;
const smooth = (lo, hi, v) => {
  let f = clamp((v - lo) / (hi - lo));
  return f * f * (3 - 2 * f);
};
// Fixed value lattice for the volumetric clouds, plasma filaments and planetary relief.
let seed = 81967;
const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) | 0) >>> 0) / 4294967296;
const field = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
function noise(x, y) {
  let i = floor(x),
    j = floor(y),
    a = x - i,
    b = y - j;
  a *= a * (3 - 2 * a);
  b *= b * (3 - 2 * b);
  const k = i & 255,
    l = (i + 1) & 255,
    m = (j & 255) * 256,
    n = ((j + 1) & 255) * 256;
  return mix(mix(field[m + k], field[m + l], a), mix(field[n + k], field[n + l], a), b);
}
function fbm(x, y, n = 7) {
  let f = 0,
    r = 0.62;
  for (let j = 0; j < n; j++) {
    f += noise(x, y) * r;
    let t = x * 1.734 - y * 1.21 + 14.59;
    y = x * 1.21 + y * 1.734 + 32.11;
    x = t;
    r *= 0.541;
  }
  return f;
}
function texture(w, h, fn) {
  let v = createCanvas(w, h),
    ctx = v.getContext("2d"),
    img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let p = fn((x - w * 0.5) / h, (y - h * 0.5) / h),
        j = 4 * (y * w + x);
      img.data[j] = p[0];
      img.data[j + 1] = p[1];
      img.data[j + 2] = p[2];
      img.data[j + 3] = p[3] ?? 255;
    }
  ctx.putImageData(img, 0, 0);
  return v;
}
function clouds(x, y) {
  let u = x * 2.5 + 0.82 * y,
    v = y * 2.6 - 0.7 * x;
  const f = fbm(u + 93, v + 32),
    q = fbm(u + 43, v + 71);
  let bend = fbm(u * 2 + f * 1.7, v * 2 + q * 1.5, 8);
  const mist = fbm(u * 5 + q * 2 + bend * 0.8, v * 5 + f * 2, 7),
    t = fbm(u * 12 + q, v * 12 + f, 6);
  let vein = abs(
    0.34 + f * 0.24 + mist * 0.104 + bend * 0.09 - abs(y + x * 0.32 + 0.058 * sin(7 * x) + q * 0.132),
  );
  let fil = exp(-9 * vein),
    edge = exp(-71 * vein);
  let bank = (0.32 + 0.68 * smooth(-0.31, 0.27, bend + q * 0.48 + mist * 0.22)) * exp(-3.25 * vein);
  let glow =
    0.09 + (1.25 * fil + 0.45 * bank + 0.55 * edge) * max(0, 0.42 + mist * 0.55 + t * 0.21 + f * 0.29);
  let dark = smooth(-0.17, 0.05, 0.075 + bend * 0.23 + 0.11 * q + 0.067 * t);
  let density = glow * (0.26 + 0.99 * dark);
  let gold = smooth(-0.58, 0.58, x * 1.13 - y * 0.68 + f * 0.4 + q * 0.7);
  let violet = 1 - abs(gold * 2 - 1);
  let highlights = 106 * pow(density, 2.1);
  let grain = (random() - 0.5) * 6;
  const R = 5 + density * (21 + gold * 176 + violet * 60) + highlights + grain;
  const G = 7 + density * (115 - 55 * gold - 48 * violet) + highlights + grain;
  const B = 22 + density * (210 - 107 * gold + violet * 42) + highlights * 0.65 + grain;
  return [R, G, B];
}
function glowDot(ctx, x, y, r, blue) {
  let grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, blue ? "#c5eaff" : "#ffe4ae");
  grad.addColorStop(0.15, blue ? "#70c2ff78" : "#ff915684");
  grad.addColorStop(1, "#00000000");
  ctx.fillStyle = grad;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function stars(bg) {
  const ctx = bg.getContext("2d");
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26900; i++) {
    let x = random() * bg.width,
      y = random() * bg.height;
    if (i > 13800)
      y =
        bg.height * 0.47 -
        (x - bg.width * 0.5) * 0.32 +
        (random() + random() - 1) * 407 +
        sin((7 * x) / bg.width) * 112;
    let b = random(),
      s = pow(b, 11),
      r = 0.42 + random() * 0.6 + s * 0.79;
    ctx.globalAlpha = (0.22 + 0.65 * s) * (0.3 + 0.7 * random());
    ctx.fillStyle = i % 5 ? "#d1ebff" : "#ffe9c1";
    ctx.fillRect(x, y, r, r);
    if (i % 110 === 0) glowDot(ctx, x, y, 6 + random() * 16, i % 4 !== 0);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
// Shaded sphere with a thin, forward-scattering upper atmosphere.
function planet(x, y) {
  x *= 2.37;
  y *= 2.37;
  let r = sqrt(x * x + y * y),
    N = sqrt(max(0, 1 - r * r)),
    u = atan2(x, N),
    v = Math.asin(min(1, max(-1, y)));
  let lit = clamp(0.76 * x - 0.57 * y - 0.55 * N);
  let haze = exp(-13 * abs(1 - r)) * clamp(0.62 * x - 0.37 * y + 0.26);
  if (r > 1) return [62, 159, 255, 173 * haze];
  let q = fbm(u * 6, v * 9),
    a = fbm(8 * u + q * 3, 8 * v + q * 2, 8),
    c = fbm(u * 10 + q, 26 * v + q * 3);
  let land = smooth(0.13, 0.16, a + q * 0.46),
    cloud = smooth(0.045, 0.465, c + 0.53 * a),
    light = lit * (0.85 + 0.14 * q);
  let side = haze + pow(1 - N, 5) * 2.28 * lit;
  let cities = land * pow(max(0, noise(285 * u, 214 * v)), 11) * (1 - cloud) * max(0, 0.54 - lit) * 208;
  let h = cloud * 165 * light;
  return [
    5 + light * (13 + 72 * land) + h + side * 78 + cities,
    8 + light * (48 + 41 * land) + h + side * 161 + cities * 0.64,
    23 + light * (102 - 43 * land) + h + side * 228 + cities * 0.18,
    255,
  ];
}
// The far side of the orbit bends into two arcs. The near arc crosses the silhouette.
function lens(X, Y) {
  let x = X * 4.62,
    y = Y * 4.62,
    r = sqrt(x * x + y * y),
    a = atan2(y, x);
  let shadow = smooth(0.948, 1.01, r),
    diskTilt = 0.158;
  let path = y - 0.042 * x - 0.025 * sin(2.3 * x);
  let mid = path - diskTilt * sqrt(2.23 / (1 + 0.28 * x * x));
  let distance = abs(mid);
  let curl = fbm(x * 1.75 + 12, mid * 29 + 3, 4);
  let swirl = noise(x * 2 + 41, mid * 71 + curl * 1.4);
  let bias = 1.07 - 0.23 * x;
  let plasma = exp(-distance * 9) * (0.74 + 0.49 * curl + 0.31 * swirl) * smooth(4.24, 1.48, abs(x));
  let disk =
    bias * plasma * (1.26 + 0.28 * sin(247 * mid + curl * 3)) +
    1.63 * exp(-distance * 45) * smooth(4.45, 1.6, abs(x));
  let core = exp(-abs(r - 1) * 84) * 1.76 + exp(-abs(r - 1) * 19) * 0.67;
  let v = fbm(r * 73 + 7, a * 3.6, 4);
  let top = 1.12 + 0.205 * sq(sin(a)) * (y > 0 ? 0.56 : 1.4);
  let dr = r - top;
  let arch =
    exp(-abs(dr) * (y < 0 ? 7 : 13)) *
    smooth(0, 0.62, abs(y)) *
    (0.94 + 0.54 * v + 0.23 * sin(159 * r + v * 7));
  let dust = exp(-abs(dr) * 3.5) * smooth(2.19, 1.52, r) * (0.44 + 0.3 * v);
  let intensity = core + shadow * (arch + dust) * bias + disk;
  let shade = smooth(4.45, 3.35, abs(x)) * smooth(2.28, 1.8, abs(y));
  let alpha = clamp(intensity * 1.91 + 0.55 * shadow * exp(-3 * abs(r - 1.25)) + (1 - shadow)) * shade;
  let hot = clamp(intensity * 0.93),
    red = clamp(intensity * 1.91);
  return [
    252 * red + 7,
    65 * red + 147 * hot + 25 * intensity,
    25 * red + 198 * sq(hot) + 0.62 * intensity,
    alpha * 255,
  ];
}
let sky, earth, hole, dots;
function prepare() {
  sky = texture(2420, 1370, clouds);
  stars(sky);
  earth = texture(940, 940, planet);
  hole = texture(2070, 990, lens);
  dots = Array.from({ length: 582 }, () => [
    random() * 2080 - 1040,
    random() * 1390 - 695,
    random(),
    random() * tau,
  ]);
}
export function space(g, t, zoom = 1, opacity = 1, world = 0, drift = 0) {
  if (opacity <= 0) return;
  if (!sky) prepare();
  g.save();
  g.globalAlpha *= opacity;
  g.translate(800, 450);
  g.scale(zoom, zoom);
  g.rotate(sin(0.23 * t) * 0.048);
  g.drawImage(sky, -1060 + drift * 32, -600, 2120, 1200);
  if (world > 0) {
    let w = 644 * world;
    g.drawImage(earth, -679 - w / 2 + drift * 92, 339 - w / 2 + 66 * drift, w, w);
    g.drawImage(earth, 515 - 94 * drift, -249, 132 * world, 132 * world);
  }
  g.globalCompositeOperation = "lighter";
  for (let [x, y, m, phase] of dots) {
    let a = 0.59 + 0.35 * sin(t * (1.95 + m * 2) + phase),
      r = 0.35 + m * 1.3;
    g.fillStyle = "rgba(200,232,255," + a + ")";
    let xx = x + sin(0.2 * t + phase) * m * 11 + drift * 88,
      yy = y + 0.26 * m * drift * 50;
    g.fillRect(xx, yy, r, r);
    if (m > 0.948) {
      let s = 7 * a;
      g.fillRect(xx - s, yy, s * 2, 1);
      g.fillRect(xx, yy - s, 1, s * 2);
      glowDot(g, xx, yy, s * 4, m > 0.96);
    }
  }
  g.restore();
}
export function accretion(g, t, x, y, r, tilt) {
  if (r <= 1) return;
  if (!sky) prepare();
  g.save();
  g.translate(x, y);
  g.rotate(tilt);
  g.scale(r / 214.2857, r / 214.2857);
  g.drawImage(hole, -1035, -495);
  g.globalCompositeOperation = "lighter";
  // Differential rotation in the plasma rings.
  for (let j = 0; j < 462; j++) {
    let rad = randField(j),
      R = 209 + rad * 185;
    let phase = (t * 2.13) / pow(R / 211, 1.5) + j * 32.32,
      theta = phase % (2 * PI);
    let f = sin(theta),
      q = cos(theta),
      X = R * q,
      Y = R * f;
    let intensity = 0.31 * exp(-abs(rad - 0.21) * 6);
    g.strokeStyle = "rgba(255,165,75," + intensity + ")";
    g.lineWidth = 0.73 + 3 * rad;
    g.beginPath();
    g.arc(0, 0, R, theta, theta + 0.46 * rad + 0.06);
    g.stroke();
    if (rad < 0.16) {
      g.fillStyle = "#ffe7b999";
      g.fillRect(X, Y, 1.9, 1.9);
    }
  }
  for (let j = 0; j < 591; j++) {
    let q = randField(j + 912),
      a = t * (1.74 + q) + j * 7.4,
      r = 911 * q,
      x = r * cos(a),
      y = 52 + 0.05 * x + (7 + 54 * q) * sin(a);
    let k = 0.61 * (1 - q) * (0.53 + 0.47 * cos(a));
    g.fillStyle = "rgba(255,194,105," + k + ")";
    g.fillRect(x, y, 3 + q * 17, 1 + q);
  }
  g.restore();
}
function randField(i) {
  return 0.5 + 0.5 * field[(i * 7531) & 65535];
}

let corona;
function cloudBurst(x, y) {
  x *= 2.33;
  y *= 2.33;
  let radius = sqrt(x * x + y * y);
  if (radius > 1.13) return [0, 0, 0, 0];
  let a = atan2(y, x);
  let v = fbm(6 * x + 19, 6 * y - 12, 6),
    w = fbm(13 * x + v * 2, 13 * y - v, 6);
  let n = fbm(3.1 * radius + cos(a) * 9, 2 * radius + sin(a) * 9, 6);
  let plume = fbm(11 * x + n * w * 2 + v * 3, 11 * y - v * n + 3 * w);
  let density = clamp(0.9 + 0.78 * plume + 0.31 * n - 0.41 * v);
  let p = radius + 0.18 * n + 0.13 * v + 0.067 * w + 0.048 * plume;
  let density2 = exp(-abs(p - 0.59) * 5.4) * (0.5 + 0.5 * density);
  let edge = exp(-abs(p - 0.63) * 35);
  let f = clamp((density2 + edge * 0.29 + 0.47 * exp(-1.5 * radius)) * density) * smooth(1.11, 0.75, radius);
  return [253 * f, 197 * f * f + 61 * edge, 103 * f * f + 83 * edge, 255];
}
export function blastCloud(g, age) {
  if (!corona) corona = texture(1120, 1120, cloudBurst);
  for (let j = 0; j < 3; j++) {
    const a = smooth(0.01 + j * 0.065, 1.9, age),
      r = (106 + 1212 * (1 - (1 - a) ** 2)) * (1 - 0.17 * j);
    g.save();
    g.translate(800, 450);
    g.rotate(0.12 * age + j * 2.159);
    g.globalAlpha *= 0.84 * (1 - a);
    g.drawImage(corona, -r, -r, 2 * r, 2 * r);
    g.restore();
  }
}
