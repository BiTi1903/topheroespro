import { disintegrate } from "./fracture.mjs";
import { weather } from "./weather.mjs";
import { space, accretion, blastCloud } from "./cosmos.mjs";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { bones } from "./bones.mjs";

let paths = [
  "lien-minh/tham-phan",
  "bo-toc/hoang-tu-sa-mac",
  "thien-nhien/hao-si",
  "bo-toc/du-si",
  "thien-nhien/phong-hanh-gia",
  "bo-toc/phu-thuy",
  "thien-nhien/tam-thai-tu",
  "lien-minh/phap-su-lua",
  "lien-minh/tu-nu",
].map((f) => "heroes/" + f + ".png");
async function loadcast() {
  let cast = [];
  for (let p of paths) {
    let im = await loadImage(fileURLToPath(new URL("../../../public/images/" + p, import.meta.url))),
      C = createCanvas(im.width, im.height),
      g = C.getContext("2d");
    g.drawImage(im, 0, 0);
    let a = im.width,
      b = im.height,
      c = 0,
      d = 0,
      { data } = g.getImageData(0, 0, a, b);
    for (let y = 0; y < im.height; y++)
      for (let x = 0; x < im.width; x++)
        if (data[4 * (y * im.width + x) + 3] > 32) {
          a = Math.min(a, x);
          b = Math.min(b, y);
          c = Math.max(c, x);
          d = Math.max(d, y);
        }
    let w = c - a + 1,
      h = d - b + 1;
    let sheet = createCanvas(w, h),
      ctx = sheet.getContext("2d");
    ctx.drawImage(im, -a, -b);
    cast.push({ im: sheet, w, h });
  }
  return cast;
}
const W = +process.env.W || 1920,
  H = (W * 9) / 16,
  V = createCanvas(W, H),
  g = V.getContext("2d"),
  { sin, cos, exp, sqrt, PI, abs, max, min, atan2, hypot } = Math,
  T = PI * 2;
GlobalFonts.registerFromPath("/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf", "Crown");
GlobalFonts.registerFromPath("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf", "Body");
let sky,
  cast,
  t,
  B = "#43adff",
  G = "#42ffae",
  R = "#ff5233",
  Y = "#ffc45e",
  I = "#bdeeff",
  L = "#ffffff",
  C = [B, G, R],
  ink = "#09132a";
const unit = (x) => min(1, max(0, x)),
  mix = (a, b, x) => a + (b - a) * x,
  s = (e) => e * e * (3 - 2 * e),
  step = (a, b, x = t) => s(unit((x - a) / (b - a))),
  go = (a, b, x = t) => unit((x - a) / (b - a)),
  bump = (a, b, x = t) => sin(PI * go(a, b, x)),
  pulse = (u, d) => (u < 0 ? 0 : exp(-u / d)),
  rand = (i) => {
    let q = sin(i * 488.47 + 12.7) * 7854;
    return q - Math.floor(q);
  },
  al = (c, a) =>
    c.slice(0, 7) +
    Math.round(255 * unit(a))
      .toString(16)
      .padStart(2, "0");
function at(x, y, a = 0, w = 1, h = w) {
  g.save();
  g.translate(x, y);
  if (a) g.rotate(a);
  g.scale(w, h);
}
function back() {
  g.restore();
}
function fade(a) {
  g.globalAlpha *= unit(a);
}
function fill(c, x = 0, y = 0, w = 1600, h = 900) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function poly(c, pts, line = 0, close = true) {
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  if (close) g.closePath();
  if (line) {
    g.strokeStyle = c;
    g.lineWidth = line;
    g.stroke();
  } else {
    g.fillStyle = c;
    g.fill();
  }
}
function arc(c, x, y, r, w = 0, start = 0, end = T) {
  g.beginPath();
  g.arc(x, y, r, start, end);
  if (w) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.stroke();
  } else {
    g.fillStyle = c;
    g.fill();
  }
}
function grad(x, y, a, b, ...colors) {
  let q = g.createLinearGradient(x, y, a, b);
  colors.forEach((k, j) => q.addColorStop(j / (colors.length - 1), k));
  return q;
}
const blobs = {};
function glow(x, y, r, c, a = 1, sy = 1) {
  if (r < 1 || a <= 0) return;
  if (!blobs[c]) {
    let cv = createCanvas(320, 320),
      ctx = cv.getContext("2d"),
      v = ctx.createRadialGradient(160, 160, 0, 160, 160, 160);
    [1, 0.73, 0.39, 0.16, 0.06, 0].forEach((f, i) => v.addColorStop(i * 0.2, al(c, f)));
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 320, 320);
    blobs[c] = cv;
  }
  g.save();
  if (c !== ink) g.globalCompositeOperation = "lighter";
  fade(a);
  g.drawImage(blobs[c], x - r, y - r * sy, r * 2, r * 2 * sy);
  back();
}
function star(x, y, r, c = L, a = 1, theta = 0) {
  if (r <= 0) return;
  at(x, y, theta);
  fade(a);
  poly(c, [
    0,
    -r,
    r * 0.13,
    -r * 0.15,
    r * 0.72,
    0,
    r * 0.12,
    r * 0.15,
    0,
    r,
    -r * 0.12,
    r * 0.15,
    -r * 0.72,
    0,
    -r * 0.13,
    -r * 0.15,
  ]);
  back();
}
function flare(x, y, r, c, f = 1) {
  glow(x, y, r * 2.5, c, 0.56 * f);
  glow(x, y, r * 3.5, c, 0.7 * f, 0.05);
  glow(x, y, r, L, 0.83 * f);
  star(x, y, r * 1.12, L, f, 0.28);
}
function ring(x, y, r, k, c, op = 1, sy = 0.32) {
  at(x, y, 0, 1, sy);
  fade(op);
  arc(c, 0, 0, r, k);
  back();
}
function glyph(x, y, r, c, op = 1, sy = 0.34, turn = t * 0.58) {
  if (r < 3 || op <= 0) return;
  at(x, y, 0, r / 150, (r * sy) / 150);
  fade(op);
  g.globalCompositeOperation = "lighter";
  g.rotate(turn);
  for (let R of [96, 123, 143, 150]) arc(c, 0, 0, R, R == 143 ? 2.5 : 1.35);
  for (let i = 0; i < 12; i++) {
    g.rotate(T / 12);
    poly(c, [-22, -94, 0, -120, 22, -94], 1.1);
    poly(c, [-5, -132, 0, -141, 5, -132, 0, -125]);
    arc(c, 0, -109, 2.8);
    for (let k = 1; k < 6; k++) {
      let a = (k * T) / 72;
      poly(c, [128 * sin(a), -128 * cos(a), 135 * sin(a), -135 * cos(a)], 1.3, false);
    }
  }
  g.rotate(-turn * 2);
  for (let i = 0; i < 3; i++) {
    g.rotate(T / 3);
    poly(c, [-82, -47, 0, 94, 82, -47], 1.35);
    arc(c, 0, 0, 160, 3, 0.12, 1.6);
  }
  back();
}
function streak(x, y, x2, y2, c, w) {
  let a = atan2(y2 - y, x2 - x),
    len = hypot(x2 - x, y2 - y);
  at(x, y, a);
  poly(grad(0, 0, len, 0, al(c, 0), c), [0, 0, len, -w / 2, len, w / 2]);
  back();
}
function sparks(x, y, c, u, P = 1, n = 56) {
  if (u < 0 || u > 1.04) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    let q = i + Math.floor(x + y) * 0.39,
      a = rand(q) * T,
      v = P * (190 + rand(q + 1) * 900),
      p = unit(u / (0.33 + 0.69 * rand(q + 2))),
      r = (1 - (1 - p) ** 2.5) * v * 0.49,
      dx = cos(a),
      dy = sin(a) * 0.79,
      X = x + dx * r,
      Y = y + dy * r + p * p * 148 * P;
    if (p == 1) continue;
    let l = (1 - p) * (12 + rand(q + 6) * 74) * P;
    streak(
      X - dx * l,
      Y - dy * l,
      X,
      Y,
      al(i % 3 ? c : L, 1 - p * p),
      (0.9 + rand(q + 3) * 6) * (1 - p * 0.72),
    );
    if (i % 4 === 0) glow(X, Y, 17 * P, c, 1 - p);
  }
  back();
}
function impact(z, p = 1) {
  let k = 0;
  for (let v of z) k += pulse(t - v, 0.115) * p;
  return k;
}
function shake(z, p = 1) {
  let a = impact(z, p);
  g.translate(14 * sin(92 * t) * a, 10 * cos(104 * t) * a);
  return a;
}
function flash(z, c = L, p = 0.5) {
  let a = 0;
  for (let v of z) a += pulse(t - v, 0.052) * p;
  fill(al(c, a), -500, -500, 2600, 1900);
}
function camera(x = 800, y = 450, z = 1, a = 0) {
  at(800, 450, a, z);
  g.translate(-x, -y);
}
function bg(v = 1, off = 0) {
  g.drawImage(sky, -85 + off, -49, 1770, 996);
  fill(al("#041431", 0.14 + 0.36 * (1 - v)), -120, -100, 1820, 1100);
  fill(grad(0, 420, 0, 960, "#01052500", "#040d3185"), -120, 350, 1820, 660);
}
function motes(seed = 0, count = 100, fast = 1) {
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < count; i++) {
    let q = i + seed,
      k = rand(q + 48),
      j = rand(q + 32),
      x = rand(q) * 1720 - 60 + 37 * sin(j * 8 + t * (0.45 + k)),
      y = 980 - ((rand(q + 47) * 1130 + t * (40 + 119 * k) * fast) % 1130);
    let r = 1 + 4 * k,
      c = x < 540 ? B : x < 1000 ? G : Y;
    let a = 0.55 + 0.4 * sin(3 * t + j * 47);
    if (k > 0.86) glow(x, y, r * 4, c, a * 0.6);
    if (i % 4 == 0) star(x, y, r * 1.7, c, a, t + j * 7);
    else arc(al(i % 3 ? c : L, a), x, y, r * 0.56);
  }
  back();
}
function speed(c, alpha = 1, dir = 0) {
  g.save();
  fade(alpha);
  for (let i = 0; i < 54; i++) {
    let j = rand(i),
      p = rand(i + 37),
      len = 50 + 300 * j,
      x = ((rand(i + 89) * 2200 + t * (800 + 1700 * p)) % 2200) - 400,
      y = p * 900;
    if (dir)
      streak(dir > 0 ? x : 1600 - x, y, dir > 0 ? x - len : 1600 - x + len, y + 3, al(c, 0.6 * j), 6 * p);
    else {
      let r = 380 + ((p * 890 + t * (780 + j * 1700)) % 870),
        a = j * T;
      streak(
        800 + cos(a) * r,
        446 + sin(a) * r * 0.65,
        800 + cos(a) * (r + len),
        446 + sin(a) * (r + len) * 0.65,
        al(c, 0.6 * p),
        2 + 9 * p,
      );
    }
  }
  back();
}
function vignette() {
  let v = g.createRadialGradient(800, 430, 320, 800, 440, 940);
  v.addColorStop(0, "#02051800");
  v.addColorStop(0.67, "#01041d20");
  v.addColorStop(1, "#010317b9");
  fill(v);
}
function txt(str, x, y, size, c, spacing = 0, font = "Crown", outline = 0) {
  at(x, y);
  g.font = size + "px " + font;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.letterSpacing = spacing + "px";
  g.lineJoin = "round";
  g.fillStyle = c;
  if (outline) {
    g.lineWidth = outline;
    g.strokeStyle = "#251731";
    g.strokeText(str, 0, 4);
    g.shadowColor = "#000818";
    g.shadowBlur = 9;
    g.shadowOffsetY = 5;
    g.strokeText(str, 0, 0);
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;
  }
  g.fillText(str, 0, 0);
  back();
}
function title(str, x, y, size) {
  let v = grad(0, y - size * 0.6, 0, y + size * 0.56, "#fffdf6", "#fff3c8", "#ffd07c", "#df8933");
  txt(str, x, y, size, v, 1, "Crown", size * 0.058);
}
function deco(x, y, l, c) {
  at(x, y);
  for (let d of [1, -1]) {
    at(0, 0, 0, d, 1);
    poly(grad(10, 0, l, 0, c, al(c, 0)), [15, 0, 42, -2, l, 0, 42, 2]);
    poly(c, [24, 0, 33, -5, 45, 0, 33, 5]);
    poly(c, [0, 0, 12, -8, 25, 0, 12, 8], 1);
    back();
  }
  star(0, 0, 16, L);
  back();
}

function shadow(x, y, h, j, c, f = 1) {
  at(x, y, 0, 1, 0.22);
  let v = g.createRadialGradient(0, 0, 0, 0, 0, h * 0.68);
  v.addColorStop(0, al("#03031a", 0.97 * f));
  v.addColorStop(0.55, al("#040618", 0.6 * f));
  v.addColorStop(1, "#03082400");
  fill(v, -h, -h, 2 * h, 2 * h);
  back();
  glow(x, y, h * 0.88, c, 0.19 * f, 0.21);
}

function crescent(x, y, r, c, a, k, sy = 0.9) {
  if (k < 0.01 || k >= 1) return;
  at(x, y, a, 1, sy);
  let s = sin(k * PI) ** 0.46;
  fade(s);
  g.globalCompositeOperation = "lighter";
  for (let l = 0; l < 4; l++) {
    let p = [],
      q = [],
      rr = r * (1 - 0.13 * l + 0.12 * k);
    for (let i = 0; i <= 34; i++) {
      let v = i / 34,
        theta = -1.6 - 2.5 * (1 - k) + (2.7 + 0.85 * k) * v,
        r1 = rr - (1 - v) * 0.24 * rr,
        r2 = r1 - rr * s * sin(v * PI) * [0.24, 0.102, 0.04, 0.012][l];
      p.push(cos(theta) * r1, sin(theta) * r1);
      q.unshift(cos(theta) * r2, sin(theta) * r2);
    }
    poly([al(c, 0.48), al(c, 0.94), L, c][l], p.concat(q));
  }
  back();
}
function bolt(x, y, xx, yy, c, p = 1, seed = 0) {
  if (p <= 0) return;
  g.save();
  fade(p);
  g.globalCompositeOperation = "lighter";
  let a = atan2(yy - y, xx - x),
    v = hypot(xx - x, yy - y),
    q = [];
  for (let i = 0; i < 30; i++) {
    let f = i / 29,
      w = sin(f * PI) * v * 0.118 * (rand(Math.floor(22 * t) * 881 + 83 * i + seed) - 0.5);
    q.push(mix(x, xx, f) + w * sin(a), mix(y, yy, f) - w * cos(a));
  }
  for (let [k, r] of [
    [al(c, 0.18), 29],
    [c, 9],
    [L, 3.8],
  ])
    poly(k, q, r, false);
  back();
}
function beam(x, y, x2, y2, c, w) {
  if (w < 0.5) return;
  let dx = x2 - x,
    dy = y2 - y;
  at(x, y, atan2(dy, dx));
  let r = hypot(dx, dy);
  g.globalCompositeOperation = "lighter";
  for (let i = 4; i > 0; i--) {
    let z = w * i * 0.36;
    poly(i === 1 ? al(L, 0.79) : al(c, i == 2 ? 0.79 : 0.14), [0, -z * 0.52, r, -z, r, z, 0, z * 0.52]);
  }
  for (let i = 0; i < 20; i++) {
    let u = (rand(i + 59) + t * 2.7) % 1,
      h = w * (0.72 + 0.4 * u) * (1 + rand(i + 9)) * (i % 2 ? 1 : -1);
    streak(u * r - 60, h * 0.9, r * u, h, i % 3 ? c : L, 3 + 6 * rand(i + 9));
  }
  for (let i = 0; i < 3; i++) {
    let q = (t * 2 + i / 3) % 1;
    ring(q * r, 0, 1.4 * w, 5, c, 1 - q, 0.99);
  }
  back();
  flare(x, y, w * 1.5, c);
  glow(x2, y2, w * 4, c, 0.55);
}
function arrow(x, y, tx, ty, p, c, sz = 1) {
  if (p < 0 || p >= 1) return;
  let k = sin(p * PI),
    dx = tx - x,
    dy = ty - y,
    X = x + dx * p,
    Y = y + dy * p - 88 * k;
  at(X, Y, atan2(dy - PI * 88 * cos(p * PI), dx), sz);
  g.globalCompositeOperation = "lighter";
  streak(-275, 0, 0, 0, c, 18);
  streak(-215, 0, -3, 0, L, 5);
  poly(c, [19, 0, -48, -16, -28, 0, -48, 16]);
  poly(L, [19, 0, -31, -7, -16, 0, -31, 7]);
  glow(0, 0, 57, c);
  back();
}
function gem(x, y, r, c, a = 0) {
  at(x, y, a, r / 60);
  glow(0, 0, 178, c, 0.72);
  poly(grad(-22, -57, 29, 65, L, c, ink), [0, -73, 37, 2, 0, 69, -37, 2]);
  poly("#ffffff9c", [0, -73, -37, 2, -12, -10]);
  poly("#ffffff64", [0, -73, 37, 2, -12, -10]);
  poly("#101d505f", [-37, 2, -12, -10, 0, 69]);
  poly("#fffae5", [0, -73, 37, 2, 0, 69, -37, 2], 2);
  star(-10, -12, 21, L);
  back();
}

function dome(x, y, r, c, f) {
  if (f <= 0) return;
  at(x, y);
  fade(f);
  g.globalCompositeOperation = "lighter";
  let v = g.createRadialGradient(0, 0, r * 0.44, 0, 0, r);
  v.addColorStop(0, al(c, 0.025));
  v.addColorStop(0.9, al(c, 0.34));
  v.addColorStop(1, al(c, 0.9));
  arc(v, 0, 0, r);
  arc(L, 0, 0, r, 3);
  g.clip();
  for (let j = -5; j <= 5; j++)
    for (let k = -4; k <= 4; k++) {
      let p = [];
      for (let i = 0; i < 6; i++) {
        let a = (i * PI) / 3;
        p.push(j * 60 + 39 * cos(a), k * 69 + 39 * sin(a) + (j % 2) * 34.5);
      }
      poly(al(c, 0.32), p, 1.9);
    }
  back();
}

const anchor = [0.455, 0.45, 0.466, 0.447, 0.416, 0.48, 0.397, 0.543, 0.442],
  ground = [316, 315, 311, 346, 319, 418, 382, 455, 436];
const faction = [0, 2, 1, 2, 1, 2, 1, 0, 0],
  names = [
    "Thẩm Phán",
    "Hoàng Tử Sa Mạc",
    "Hào Sĩ",
    "Du Sĩ",
    "Phong Hành Giả",
    "Phù Thủy",
    "Na Tra",
    "Pháp Sư Lửa",
    "Tu Nữ",
  ];
const col = (i) => C[faction[i]];
// Separate the silhouette once, keeping the source colors of each layer.
function prepare() {
  cast.forEach((ch, i) => {
    ch.layers = [];
    for (let [kind, x, y, pts] of bones[i]) {
      let sprite = createCanvas(ch.w, ch.h),
        ctx = sprite.getContext("2d"),
        base = ch.im.getContext("2d");
      for (let e of [ctx, base]) {
        e.save();
        e.beginPath();
        e.moveTo(pts[0], pts[1]);
        for (let j = 2; j < pts.length; j += 2) e.lineTo(pts[j], pts[j + 1]);
        e.closePath();
        if (e === ctx) {
          e.clip();
          e.drawImage(ch.im, 0, 0);
        } else {
          e.globalCompositeOperation = "destination-out";
          e.fill();
        }
        e.restore();
      }
      ch.layers.push({ kind, x, y, sprite });
    }
  });
}
function pose(i, x, y, h, d, o = {}, ghost = 1) {
  let ch = cast[i],
    { lean = 0, swing = 0, arm = 0, hit = 0, run = 0, jump = 0, squat = 0, nod = 0, spin = 0, reach = 0 } = o,
    sc = h / ch.h,
    wave = sin(t * 4.82 + i),
    air = unit(jump / 112),
    cycle = sin(t * 21 + i),
    stride = run * cycle;
  at(x, y, 0, sc * d, sc);
  fade(ghost);
  let center = anchor[i] * ch.w,
    floor = ground[i],
    hips = floor * 0.78,
    bodyY = hips - floor + wave * 4 + 9 * abs(stride) + squat * floor * 0.14;
  if (spin) {
    g.translate(0, -floor * 0.51);
    g.rotate(spin);
    g.translate(0, floor * 0.51);
  }
  let tilt = lean + 0.027 * wave - 0.08 * hit;
  function part({ kind: k, x, y, sprite }) {
    let sign = k === "leg" ? 1 : -1;
    let angle =
      k === "face"
        ? -0.46 * tilt + 0.056 * cos(t * 4.82 + i) + 0.14 * hit + nod
        : k === "hand"
          ? swing + 0.083 * cos(t * 4 + i) + 0.18 * stride
          : k === "guard"
            ? arm - 0.065 * sin(t * 5 + i) - 0.19 * stride
            : k === "cloth"
              ? 0.23 * sin(t * 6) + 0.24 * air
              : sign * (0.29 * air + 0.18 * squat) + 0.47 * stride - 0.49 * tilt;
    let isfoot = k === "leg" || k === "foot",
      shift = k === "hand" ? reach : 0;
    at(
      x + shift,
      y - (isfoot ? (abs(stride) * 10 + air * 7) * (stride * sign >= 0 ? 1 : 0) : 0),
      angle * (isfoot && [5, 7, 8].includes(i) ? 0.4 : k === "face" && [4, 6, 7, 8].includes(i) ? 0.6 : 1),
    );
    if (i === 0 && k === "hand" && o.wrist !== undefined) hammerRig(sprite, x, y, o.wrist, o.force);
    else if (i === 2 && k === "guard" && o.cane !== undefined)
      pandaGrip(sprite, x, y, o.cane - angle - tilt, o.stretch);
    else g.drawImage(sprite, -x, -y);
    back();
  }
  at(0, bodyY, tilt);
  g.translate(-center, -hips);
  if (i === 2) poly("#3a231b", [46, 86, 97, 110, 123, 143, 72, 210, 25, 184, 23, 136]);
  // Back the pivot with a small joint before painting the overlapping layers.
  for (let b of ch.layers) {
    let { x: a, y: bY, kind: k } = b;
    let radius = k === "face" ? 26 : k === "leg" || k === "foot" ? 18 : k === "cloth" ? 9 : 19;
    if (k === "hand" && reach) poly("#302231", [a, bY, a + reach, bY], radius * 1.65, false);
    arc(
      ["#412c25", "#44222a", "#282327", "#41292c", "#412b21", "#312842", "#412222", "#461624", "#292639"][i],
      a,
      bY,
      radius,
    );
  }
  for (let b of ch.layers) if (["cloth", "leg", "foot"].includes(b.kind)) part(b);
  if (i === 2 && o.cane !== undefined) {
    g.save();
    g.beginPath();
    g.rect(0, 78, ch.w, ch.h);
    g.rect(52, 0, ch.w, 78);
    g.clip();
    g.drawImage(ch.im, 0, 0);
    back();
  } else g.drawImage(ch.im, 0, 0);
  for (let kind of ["face", "guard", "hand"]) for (let b of ch.layers) if (kind === b.kind) part(b);
  back();
  back();
}
function hero(i, x, y, h, d = 1, o = {}) {
  let { jump = 0, hit = 0, trail = 0, power = 0, seal = 0 } = o,
    c = col(i),
    hover = [1, 5, 6, 7, 8].includes(i) ? h * (0.115 + 0.049 * sin(t * 4 + i)) : 0,
    z = y - hover - jump;
  shadow(x, y, h, hover + jump, c, 0.86);
  if (seal) glyph(x, y, h * 0.65, c, seal, 0.265);
  glow(x, z - h * 0.48, h * 0.85, c, 0.14 + power * 0.46);
  if (trail) {
    for (let j = 3; j > 0; j--) pose(i, x - trail * j * 0.29, z, h, d, o, 0.078 * (4 - j));
    for (let j = 0; j < 9; j++) {
      let v = rand(j + 5),
        xx = x + trail * (0.2 - v * 0.55);
      streak(xx - trail, z - h * v, xx, z - h * v, al(c, 0.55), 2 + v * 5);
    }
  }
  pose(i, x, z, h, d, o);
  if (hit > 0) glow(x, z - h * 0.44, h * 0.6, "#ffdbaf", hit * 0.58);
}

const gold = "#ffb749",
  fire = "#ff5416",
  hot = "#ffe58b",
  jade = "#66ffb2",
  aqua = "#66eaff",
  violet = "#b479ff",
  mint = "#a6ff56";
let u = 0;
const st = (a, b) => step(a, b, u),
  bn = (a, b) => bump(a, b, u),
  dec = (a, k = 0.18) => pulse(u - a, k),
  local = (m, d = 0.14) => m.reduce((s, a) => s + dec(a, d), 0);
// Keep the skill active from its portrait through the last impact and recovery.
function atmosphere(hits, offset) {
  const healing = t >= 63.5 && t < 68;
  if (!healing && (t < 3.5 || t >= 57.5 || u < 1.8)) return;
  const first = u < 7.05;
  const id = healing ? 8 : 2 * Math.floor((t - 3.5) / 13.5) + Number(first);
  const age = u - (healing ? 6 : first ? 1.8 : 7.05);
  const duration = healing ? 4.5 : first ? 5.25 : 6.45;
  const level = step(0, 0.42, age) * (1 - 0.68 * step(duration - 0.66, duration, age));
  const beat = min(1, local(hits, 0.27));
  weather(g, sky, id, offset, age, level);
  g.save();
  fade(level * (age < 1.5 ? 0.63 : 1));
  const c = colors[id];
  glow(800, 718, 1010, c, 0.21 + 0.29 * beat, 0.22);
  if (id === 0) {
    // Storm forks gather above the hammer before the two downstrokes.
    const charge = bn(9.55, 10.25) + bn(10.42, 11.42);
    for (let side of [-1, 1]) {
      lightning(886 + side * 631, -60, 888 + side * 106, 139, 0.33 * charge + beat * 0.7, B, side * 68);
      lightning(900 + side * 198, -69, 1039 + side * 43, 686, beat * 0.82, aqua, side * 37);
    }
    glow(891, 135, 441, B, 0.48 + charge * 0.42);
    glyph(899, 116, 269 + 90 * charge, I, 0.69 * charge, 0.24, -t * 2);
    glow(1038, 392, 103 + 82 * beat, I, beat, 3.62);
  }
  if (id === 1) {
    sun(659 - age * 27, 161, 87, gold);
    for (let j = 0; j < 184; j++) {
      const z = rand(j + 411), w = 48 + 232 * z;
      const x = 1810 - ((rand(j) + age * (0.46 + z * 0.38)) % 1) * 2240;
      const y = 66 + rand(j + 53) * 718 + sin(x * 0.006 + t * 3 + j) * 56;
      streak(x + w, y - 21 * cos(j + t), x, y, al(hot, 0.24 + z * 0.48), z * 4);
    }
    for (let j = 0; j < 5; j++) {
      const y = 263 + 61 * j;
      ribbon(-150, y - 91, 1780, y + 91, 96 * sin(t * 3 + j), 9, gold, 0.47, 72);
    }
  }
  if (id === 2) {
    // Backlit bamboo bends with the staff. Three depths sway out of phase.
    glow(899, 204, 489, mint, 0.62);
    for (let j = 0; j < 32; j++) {
      const depth = rand(j + 64), x = rand(j) * 1840 - 120;
      const height = 192 + 425 * depth;
      at(x, 430 + depth * 54, 0.2 * sin(j * 31) + 0.06 * sin(t * 2 + j) + beat * 0.059);
      fade(0.34 + depth * 0.45);
      const shade = depth > 0.7 ? "#042e32" : "#085043";
      fill(shade, -7 * depth - 3, -height, 6 + 14 * depth, height);
      for (let k = 0; k < height; k += 87) {
        fill(shade, -6 - 7 * depth, -k, 12 + 14 * depth, 6);
        for (let side of [-1, 1]) {
          at(0, -k, side * (0.43 + 0.18 * sin(t * 4 + j + k)), side, 1);
          poly(shade, [0, 0, 28, -50, 77, -72, 42, -29]);
          poly(shade, [15, -24, 67, -43, 98, -30, 55, -29]);
          back();
        }
      }
      back();
    }
    glow(791, 461, 866, jade, 0.42, 0.18);
    leaves(682, 237, age % 1.82, mint, 1.46, 88);
  }
  if (id === 3) {
    const power = st(5.12, 6.16);
    sun(436, 155, 94 + 26 * power, R, true);
    for (let j = 0; j < 15; j++) {
      const x = 436 + (j - 7) * 136;
      const y = -130 + ((t * 0.92 + rand(j)) % 1) * 758;
      streak(x, y - 480, x, y, al(hot, 0.31 + power * 0.41), 6 + rand(j) * 29);
    }
    glow(436, 454, 127, gold, power * 0.62, 3.9);
  }
  if (id === 4) {
    // Curtains of aurora undulate in the rain behind the volley.
    for (let j = 0; j < 2; j++) {
      let edge = [];
      for (let x = -130; x < 1770; x += 6) {
        const y = 145 + 103 * j + 52 * sin(x * 0.008 + t * 2 + j) + 29 * sin(0.013 * x - t);
        edge.push(x, y);
        streak(x + 126, y - 340, x, y, al(j ? G : aqua, 0.38 + 0.31 * sin(x * 0.04 + t * 4)), 14);
      }
      poly(al(j ? mint : I, 0.67), edge, 3.4, false);
    }
    const rainPower = st(9.43, 10.1) * (1 - st(11.84, 12.22));
    orbit(957, 111, 381, jade, rainPower, 0.23, -0.06, 5);
    lightning(1536, -121, 1199, 305, beat * 0.59, G, 64);
  }
  if (id === 5) {
    const open = 0.12 + 0.88 * step(0.1, 1.85, age);
    at(739, 150, -0.06, 1, open);
    glow(0, 0, 312, violet, 0.88, 0.64);
    const lid = [];
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 41; k++) {
        const x = (k - 20) / 20;
        lid.push(x * 188 * (j ? 1 : -1), (1 - x * x) * (j ? 62 : -62));
      }
    poly("#190731", lid);
    poly("#f6a1ff", lid, 4);
    g.clip();
    const x = 23 - 85 * st(3.71, 6.25);
    arc(violet, x, 0, 63);
    glow(x, 0, 101, "#ffa1ff", 0.98);
    poly("#100728", [x, -59, x + 17, 0, x, 59, x - 17, 0]);
    star(x + 21, -25, 20, L);
    back();
    for (let j = 0; j < 12; j++) {
      const a = t * 1.8 + j * T / 12;
      wisp(739 + cos(a) * 431, 163 + 95 * sin(2 * a), 13 + 8 * sin(a), violet, 0.74, a);
    }
  }
  if (id === 6) {
    for (let side of [-1, 1]) {
      const x = 785 + side * (398 - 91 * sin(age * 2)), y = 159 + side * 38 * cos(age * 3);
      sun(x, y, 54, "#ff614b");
      at(x, y, side * age * 3.7);
      for (let j = 0; j < 8; j++) {
        g.rotate(PI / 4);
        poly(grad(39, 0, 170, 0, hot, "#ff6928a1", "#e8383100"), [49, 0, 88, -15, 167, -73, 118, -18, 61, 16]);
      }
      back();
      ring(x, y, 96, 3.5, hot, 0.7, 1);
    }
  }
  if (id === 7) {
    for (let j = 0; j < 47; j++) {
      const z = rand(j + 4), p = (age * (0.52 + 0.89 * z) + rand(j + 198)) % 1;
      const x = rand(j) * 2050 - 340 * p, y = -110 + 488 * p;
      streak(x + 172 * z, y - 249 * z, x, y, al(gold, 1 - p * p), 3 + 9 * z);
      glow(x, y, 7 + 31 * z, fire, 1 - p * p);
      arc(al(hot, 1 - p), x, y, 1 + 3 * z);
    }
    glow(555, 66, 405, fire, 0.44 + 0.46 * beat, 0.56);
  }
  if (id === 8) {
    sun(800, 53, 69, hot);
    for (let j = 0; j < 32; j++) {
      const x = rand(j) * 1760 - 80, w = 14 + 65 * rand(73 + j);
      poly(grad(0, -15, 0, 751, "#fffad790", "#fffdd92a", "#fffad700"),
        [800 + (x - 800) * 0.29, -50, x - w, 751, x + w, 751]);
      const a = (rand(j + 32) + age * 0.34) % 1;
      at(x + 68 * cos(a * 9 + j), a * 990 - 64, sin(t * 3 + j), 0.5 + rand(j));
      fade(sin(a * PI));
      poly("#fff7cb", [0, 20, -6, 4, -4, -14, 9, -31, 8, -2, 3, -7, 5, 1]);
      back();
    }
  }
  back();
}

function sun(x, y, radius, c, eclipse = false) {
  glow(x, y, radius * 3.9, c, 0.87);
  arc(grad(0, y - radius, 0, y + radius, L, hot, c), x, y, radius);
  if (eclipse) arc("#200921", x + 2, y - 4, radius * 0.93);
  glow(x, y + radius * 0.62, radius * 3.73, c, 0.6, 0.081);
  ring(x, y, radius * 1.11, 2, hot, 0.74, 1);
  for (let j = 0; j < 4; j++) {
    const a = t * 0.41 + PI * j / 2;
    arc(hot, x, y, radius * 1.24, 2, a, a + 1.19);
  }
}


function scene(x, y, z, angle, brightness, m = [], force = 0.78) {
  camera(x, y, z, angle);
  shake(
    m.map((a) => t - u + a),
    force,
  );
  bg(brightness, (800 - x) * 0.09);
  fill(grad(0, 490, 0, 922, "#04072c00", "#050c2a5c"), -150, 475, 1920, 600);
  atmosphere(m, (800 - x) * 0.09);
  motes(23, 64, 1.7);
}
function frame() {
  back();
  vignette();
}
function ribbon(x, y, X, H, k, w, c, a = 1, bend = 0) {
  if (a < 0.002 || w < 0.1) return;
  let len = hypot(H - y, X - x);
  if (len < 1) return;
  at(x, y, atan2(H - y, X - x));
  fade(a);
  g.globalCompositeOperation = "lighter";
  let A = [],
    Bq = [],
    pts = [];
  for (let j = 0; j <= 25; j++) {
    let v = j / 25,
      h = sin(v * PI),
      p = h * (k + bend * sin(v * PI * 2)),
      r = w * h ** 0.69 * 0.5;
    A.push(v * len, p - r);
    Bq.unshift(v * len, p + r);
    pts.push(v * len, p);
  }
  poly(al(c, 0.78), A.concat(Bq));
  poly(c, pts, max(1, w * 0.21), false);
  if (w > 7) poly(al(L, 0.86), pts, max(1, w * 0.062), false);
  back();
}
function drift(x, y, r, h, c, a = 1, way = 1, n = 64) {
  if (a <= 0) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    let p = (rand(i + 83) + t * (0.47 + 0.89 * rand(i + 288))) % 1,
      d = rand(i + 198),
      A = rand(i + 28) * 6.28 + 0.77 * t + sin(p * 4.3) * 0.75;
    let xx = x + r * (0.32 + d * 0.7) * sin(A) * (1 + 0.3 * p),
      yy = y - h * p * way + 56 * cos(A),
      w = (1 + 3 * rand(i + 65)) * sin(p * PI),
      b = a * sin(p * PI);
    if (i % 5 === 1) star(xx, yy, w * 2.9, c, b, 4 * t + d);
    else {
      arc(al(i % 4 ? c : L, b), xx, yy, w * 0.57);
      if (i % 3 === 0)
        poly(al(c, b * 0.59), [xx, yy, xx - w * 1.9 * cos(A), yy + w * 4 * way], w * 0.61, false);
    }
    if (i % 6 === 0) glow(xx, yy, w * 5, c, b * 0.66);
  }
  back();
}
function orbit(x, y, r, c, a = 1, sy = 0.47, angle = -0.2, n = 3) {
  if (a <= 0.01) return;
  at(x, y, angle, 1, sy);
  g.globalCompositeOperation = "lighter";
  fade(a);
  for (let j = 0; j < n; j++) {
    let q = t * 3.75 + (j * T) / n,
      m = r * (1 + 0.09 * sin(q * 3 + t));
    for (let k = 0; k < 5; k++)
      arc(al(c, 0.83 - k * 0.15), 0, 0, m, (5 - k * 0.79) / sy, q - 0.42 * (k + 1), q - 0.419 * k);
    let X = m * cos(q),
      Y = m * sin(q);
    at(X, Y, 0, 1, 1 / sy);
    star(0, 0, 15, L, 1, t * 3);
    glow(0, 0, 44, c, 0.8);
    back();
  }
  back();
}
function debris(x, y, p, c, size = 1, n = 34) {
  if (p < 0 || p > 1.4) return;
  for (let j = 0; j < n; j++) {
    let v = rand(j + 821),
      a = (rand(j + 430) - 0.5) * 2.9,
      life = p / (0.39 + v * 1.04);
    if (life > 1) continue;
    let r = (2 + rand(j + 91) * 11) * size * (1 - 0.66 * life),
      X = x + sin(a) * (121 + v * 515) * size * life,
      Y = y - (0.2 + 0.8 * cos(a)) * 4 * life * (1 - life) * size * (48 + v * 278);
    at(X, Y, life * 12 + v * 18, r);
    fade(1 - life ** 3);
    poly("#1d2338", [-1, 0, -0.44, -0.6, 0.83, -0.58, 1, 0.06, 0.05, 0.99]);
    poly("#52516a", [-1, 0, -0.44, -0.6, 0.83, -0.58, -0.1, 0.34]);
    poly(c, [-0.44, -0.6, 0.83, -0.58, 0.34, -0.29, -1, 0.04]);
    back();
  }
}
function cracks(x, y, p, c, r = 450) {
  if (p < 0 || p > 2.7) return;
  at(x, y, 0, 1, 0.36);
  fade(1 - step(0.76, 2.65, p));
  let k = go(0, 0.25, p);
  for (let j = 0; j < 14; j++) {
    let a = (T * (j + rand(j) * 0.6)) / 14,
      b = r * (0.43 + 0.65 * rand(j + 103)),
      X = 0,
      Y = 0;
    for (let i = 1; i <= 8; i++) {
      let f = (k * i) / 8,
        theta = a + (rand(i + j * 8) - 0.5) * 0.37,
        xx = b * f * cos(theta),
        yy = b * f * sin(theta),
        w = 9 - i;
      poly("#080c22", [X, Y, xx, yy], w * 3, false);
      poly(c, [X, Y, xx, yy], w * 1.2, false);
      if (i === 5)
        poly(
          al(c, 0.74),
          [
            xx,
            yy,
            xx + 57 * cos(a + 0.9),
            yy + 57 * sin(a + 0.9),
            xx + 102 * cos(a + 0.41),
            yy + 102 * sin(a + 0.41),
          ],
          2.5,
          false,
        );
      X = xx;
      Y = yy;
    }
  }
  back();
}
function hitFX(x, y, p, c, size = 1, ground = false, angle = 0.35) {
  if (p < 0 || p > 1.4) return;
  let k = exp(-p * 7),
    v = 1 - k;
  glow(x, y, size * 328, c, k * 0.63);
  flare(x, y, 84 * k * size, c);
  at(x, y, angle, size);
  fade(k);
  g.globalCompositeOperation = "lighter";
  for (let j = 0; j < 10; j++) {
    g.rotate(PI * 0.2);
    let r = (75 + 203 * rand(j)) * sqrt(k);
    poly(j % 3 ? c : L, [2, -7, r, 0, 6, 9]);
  }
  back();
  sparks(x, y, c, p, size, 108);
  sparks(x, y, hot, p * 0.87, size * 0.79, 46);
  if (p < 0.5) {
    for (let j = 0; j < 3; j++) {
      let r = size * (33 + v * (166 + j * 51));
      at(x, y, angle + j * 1.16, 1, 0.55 + j * 0.16);
      g.globalCompositeOperation = "lighter";
      fade(k);
      arc(j ? c : L, 0, 0, r, 2 + 7 * k, p * 7, p * 7 + 4.74);
      back();
    }
  }
  if (ground) {
    ring(x, y, 10 + size * 540 * v, 1 + 16 * k, c, k, 0.241);
    ring(x, y, 65 + size * 590 * v, 2, L, k, 0.224);
    debris(x, y, p, c, size);
  }
}
function arcSlash(x, y, r, c, a, p, ys = 0.74) {
  if (p < 0 || p > 1) return;
  crescent(x, y, r, c, a, p, ys);
  let b = sin(PI * p);
  at(x, y, a, 1, ys);
  g.globalCompositeOperation = "lighter";
  fade(b);
  for (let j = 0; j < 42; j++) {
    let v = rand(15 + j),
      theta = -1.6 - 2.5 * (1 - p) + (2.7 + 0.85 * p) * v,
      rr = r * (0.8 + 0.37 * rand(j + 77)),
      len = 0.07 + 0.35 * rand(j + 31);
    arc(j % 5 ? c : L, 0, 0, rr, rand(j + 34) * 3.5 + 0.7, theta - len, theta);
    if (j % 5 == 0) glow(rr * cos(theta), rr * sin(theta), 38, c, 0.48);
  }
  back();
}
function leaves(x, y, p, c = G, s = 1, n = 52) {
  if (p < 0 || p > 2) return;
  for (let j = 0; j < n; j++) {
    let k = rand(376 + j),
      f = p / (0.86 + 1.1 * k);
    if (f > 1) continue;
    let a = rand(j + 671) * T,
      r = s * (66 + 516 * k) * (1 - (1 - f) ** 3),
      X = x + cos(a) * r + 21 * sin(f * 10 + j),
      Y = y + sin(a) * r * 0.76 + 173 * f * f;
    at(X, Y, j + 9 * f, s * (0.31 + 0.97 * k));
    fade(1 - f * f);
    g.scale(0.48 + 0.45 * sin(f * 12 + j), 1);
    poly(j % 3 ? c : "#d5ff8b", [-2, 12, -9, 2, -5, -11, 4, -19, 9, -4, 6, 6]);
    poly("#06625897", [-2, 12, 4, -19, 9, -4, 6, 6]);
    back();
  }
}
function rain(f, close = false) {
  if (f < 0.01) return;
  g.save();
  fade(f);
  let n = close ? 83 : 458;
  if (!close) fill(grad(0, 0, 0, 910, "#0711338a", "#17496346", "#51acba22"), -300, -220, 2200, 1390);
  for (let i = 0; i < n; i++) {
    let k = rand(i + 303),
      v = (t * (close ? 2110 : 1190) * (1 + 0.74 * k) + rand(i + 4) * 1450) % 1450,
      y = v - 225,
      x = ((rand(i + 63) * 2130 - 388 * t + 0.22 * (1450 - v) + 213000) % 2130) - 310,
      r = (close ? 52 : 29) * (k + 0.53);
    poly(
      al(close ? I : "#86d3f6", (close ? 0.35 : 0.46) * k + 0.086),
      [x, y, x - r * 0.35, y + r],
      close ? 1.59 + k * 1.41 : 0.89 + 1.17 * k,
      false,
    );
  }
  if (!close)
    for (let j = 0; j < 93; j++) {
      let p = (t * (1.6 + rand(j + 7)) + rand(j)) % 1,
        X = rand(336 + j) * 1800 - 100,
        Y = 449 + rand(j + 666) * 500,
        s = (Y - 280) / 570;
      ring(X, Y, (3 + 33 * p) * s, 2.1, I, 0.56 * (1 - p), 0.23);
      if (p < 0.47)
        for (let k = -1; k <= 1; k++) {
          let x = X + p * 23 * k,
            y = Y - 39 * p * (1 - p * 2) * s * (k == 0 ? 1.65 : 1);
          arc(al(I, 0.86 - 1.6 * p), x, y, 1.7 * s);
        }
    }
  back();
}
function lightning(x, y, X, H, f, c, seed = 0) {
  if (f < 0.01) return;
  at(x, y, atan2(H - y, X - x));
  let l = hypot(H - y, X - x),
    q = [0, 0],
    idx = Math.floor(18 * t) * 42 + seed;
  g.globalCompositeOperation = "lighter";
  fade(f);
  for (let j = 1; j < 46; j++) {
    let p = j / 45,
      v = l * (rand(idx + j) - 0.5) * 0.093 * sin(p * PI) + l * 0.047 * sin(p * 13 + seed) * sin(p * PI);
    q.push(p * l, v);
    if (j % 6 === 1) {
      let pts = [p * l, v],
        d = j % 4 === 1 ? -1 : 1;
      for (let i = 1; i <= 9; i++)
        pts.push(p * l + i * 11 + rand(j + i + idx) * 36, v + d * (i * 8 + rand(i + idx) * 49));
      poly(al(c, 0.57), pts, 6, false);
      poly(L, pts, 1.2, false);
    }
  }
  for (let [color, width] of [
    [al(c, 0.086), 64],
    [al(c, 0.36), 23],
    [c, 9],
    [L, 3.4],
  ])
    poly(color, q, width, false);
  back();
}

// Fragments with ballistic motion, tumbling facets and small reflected trails.
function spray(x, y, p, c, n = 42, size = 1, liquid = false) {
  if (p < 0 || p > 1.7) return;
  for (let i = 0; i < n; i++) {
    let seed = i + 236.8 * x,
      v = rand(seed + 19),
      z = rand(seed),
      life = 0.39 + 1.22 * v,
      q = p / life;
    if (q >= 1) continue;
    const dx = (2 * z - 1) * (118 + rand(seed + 39) * 358) * size,
      height = size * (45 + rand(seed + 14) * 257) * v,
      X = x + q * dx,
      H = y - 4 * height * q * (1 - q) + q * (rand(i + 63) - 0.5) * 95,
      r = (1.18 + rand(seed + 89) * (liquid ? 2.62 : 4)) * size * (1 - 0.6 * q);
    g.save();
    fade(1 - q * q);
    if (i % 4 === 0) glow(X, H, r * 6, c, 0.71);
    if (liquid) {
      const length = 0.027 + v * 0.031;
      poly(al(c, 0.7), [X - dx * length, H + 4 * height * (1 - 2 * q) * length, X, H], r * 0.74, false);
      arc("#e8ffff", X, H, r * 0.8);
    } else {
      at(X, H, 16 * q + i, r);
      poly(c, [-1.3, -0.1, 0.5, -0.74, 1.44, 0.36, -0.6, 1]);
      poly("#fffcdf", [-1.3, -0.1, 0.5, -0.74, 0.7, -0.41, -0.14, 0.3]);
      back();
    }
    back();
  }
}
function magicDust(x, y, h, c, k) {
  if (k < 0.01) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 98; i++) {
    let p = (rand(i + 21) + t * (0.44 + 0.51 * rand(i + 33))) % 1,
      a = 2 * t + i * 2.4 + p * 7.3,
      r = 172 + 23 * sin(29 * p + i),
      X = x + cos(a) * r,
      H = y - p * h + 50 * sin(a),
      b = sin(p * PI);
    if (i % 5 === 0) star(X, H, (7 + 4 * sin(t * 3 + i)) * b, L, k * 0.87, t * 2 + i);
    else arc(al(c, k * b), X, H, 0.68 + 2.1 * rand(i + 550));
  }
  back();
}
function torchTrail(x, y, theta, k) {
  if (k < 0.002) return;
  at(x, y, theta);
  g.globalCompositeOperation = "lighter";
  fade(k);
  for (let j = 0; j < 14; j++) {
    let a = rand(j + 4),
      y = (2 * a - 1) * 37 + 13 * sin(t * 13 + j);
    ribbon(
      -349 * a - 90,
      y * 2.7,
      -23,
      y,
      y * 0.44,
      2.4 + 4 * rand(j),
      j % 3 === 0 ? hot : fire,
      0.64,
      12 * sin(t * 13 + j),
    );
  }
  back();
}

function vortex(x, y, r, f) {
  if (f <= 0) return;
  at(x, y, 0, r / 220);
  fade(f);
  for (let j = 0; j < 56; j++) {
    let p = (t * 0.57 + j / 56) % 1,
      a = p * T * 2.5 + t * 7,
      w = 82 + 193 * p + 17 * sin(13 * p + t * 6),
      h = -581 * p;
    let X = w * cos(a),
      H = h + sin(a) * w * 0.25;
    glow(X, H, 65 + 104 * p, "#eea049", 0.15 * sin(PI * p));
  }
  for (let j = 0; j < 237; j++) {
    let p = (t * 0.8 + rand(j + 54)) % 1,
      a = t * 11 + rand(j) * T + 3 * p,
      r = 48 + 200 * p + 90 * rand(4 * j + 89),
      X = r * cos(a),
      H = -548 * p + sin(a) * r * 0.23;
    poly(
      al(j % 3 ? "#ed9450" : hot, 0.85 * sin(PI * p)),
      [X, H, X + sin(a) * rand(j + 19) * 44, H + 9 - cos(a) * 7],
      0.7 + rand(j + 49) * 4,
      false,
    );
  }
  for (let j = 0; j < 8; j++) {
    let p = (t * 0.72 + j / 8) % 1,
      w = 86 + 215 * p,
      h = -552 * p;
    orbit(0, h, w, j % 2 ? gold : hot, 0.82 * sin(PI * p), 0.21, -0.12 * sin(t * 5 + p * 4), 2);
  }
  back();
}
function stun(x, y, f) {
  if (f <= 0.01) return;
  orbit(x, y, 79, gold, f, 0.24, 0.03);
  for (let j = 0; j < 4; j++) {
    let a = (j * PI) / 2 + 6 * t;
    star(x + 76 * cos(a), y + 19 * sin(a), 13 + 9 * f, hot, f, a);
  }
}
// Project the two arms and trailing silk independently around a vertical turntable.
function whirlingPrince(x, y, h, angle, f, trail) {
  const ch = cast[1],
    sc = h / ch.h,
    ca = cos(angle),
    sa = sin(angle),
    project = 1 - (1 - abs(ca)) * 0.24 * f,
    side = ca >= 0 ? -1 : 1;
  const flip = sa > 0 ? 1 : -1;
  shadow(x, y, h, 0, gold);
  const H = y - h * 0.5 - 49 - 57 * f - 19 * f * sin(angle * 2);
  vortex(x, y - 8, 255, 0.82 * f);
  for (let half of [0, 1]) {
    at(x, H + 55, -0.062 + 0.047 * sin(angle), 1, 0.263);
    g.globalCompositeOperation = "lighter";
    fade(f);
    g.beginPath();
    g.rect(-624, half ? 0 : -443, 1248, 443);
    g.clip();
    for (let j = 0; j < 37; j++) {
      let a = angle * (j % 2 === 0 ? 0.94 : 1.18) + j * 4.51,
        b = rand(328 + j),
        r = 197 + b * 169;
      arc(
        al(j % 3 ? gold : hot, 0.29 + 0.48 * b),
        0,
        ((j % 4) - 1.5) * 32,
        r,
        1.7 + b * 5,
        a,
        a + 0.28 + 0.73 * b,
      );
    }
    for (let j = 0; j < 2; j++) {
      let a = angle + PI * j,
        r = 296 + 17 * cos(angle);
      for (let k = 0; k < 14; k++) {
        let b = a - 0.14 * k;
        arc(al(k < 2 ? L : gold, 0.85 - k * 0.057), 0, 0, r, (14 - k) * 1.68, b - 0.147, b);
      }
      at(r * cos(a), r * sin(a), 0, 1, 3.7);
      flare(0, 0, 25, gold, 0.78);
      back();
    }
    back();
    if (half === 1) break;
    if (trail)
      for (let j = 1; j <= 2; j++)
        pose(
          1,
          x + trail * j * 0.37,
          H + h * 0.5,
          h,
          side,
          { lean: 0.11, swing: -0.32, arm: 0.26 },
          0.14 / j,
        );
    at(x, H, 0.037 * sin(angle), sc);
    const bodyScale = 1 - 0.12 * f,
      cx = anchor[1] * ch.w;
    function bodyPart(kind) {
      const { x: px, y: py, sprite } = ch.layers.find((a) => a.kind === kind);
      if (kind === "face" || kind === "cloth") {
        at(0, 0, 0, side * project, bodyScale);
        at(px - cx, py - 158, kind === "cloth" ? 0.23 * sa - 0.35 * f : 0.09 * sa - 0.02);
        g.drawImage(sprite, -px, -py);
        back();
        back();
      } else {
        const sign = kind === "guard" ? -1 : 1,
          depth = sign * sa,
          tip = kind === "guard" ? -0.85 : 0.85;
        let reach = side * (px - cx) * project + sign * sa * 41;
        let dir = side;
        const d = 1 + 0.19 * depth;
        at(reach, 32 + 23 * depth, 0, dir * d * (0.52 + 0.48 * abs(ca)), d);
        g.rotate(-tip * 0.47 * f + 0.11 * sa);
        g.drawImage(sprite, -px, -py);
        back();
      }
    }
    at(0, 0, 0, side * project, bodyScale);
    poly("#272641", [-46, 15, 47, 15, 86, 102, -63, 114, -139, 141, -64, 61]);
    poly("#5b5375", [-50, 37, -131, 135, -52, 99]);
    poly("#f3c883", [-80, 103, 80, 99, 0, 115]);
    back();
    bodyPart(flip > 0 ? "guard" : "hand");
    at(0, 0, 0, side * project, bodyScale);
    g.drawImage(ch.im, -cx, -158);
    back();
    bodyPart("face");
    bodyPart(flip > 0 ? "hand" : "guard");
    back();
  }
  drift(x, H + 163, 319, 353, gold, 0.84 * f, 1, 90);
}
function sandRush() {
  const M = [4.24, 4.79, 5.36, 6.19],
    f = local(M),
    d = st(3.52, 4.24),
    a = st(4.38, 4.82),
    b = st(4.98, 5.36),
    e = st(5.64, 6.19),
    q = st(6.25, 6.94);
  let x = 474 - 56 * d - 55 * a - 55 * b - 92 * e,
    z = 1189 - 435 * d - 58 * a - 66 * b - 100 * e + 422 * q;
  let turn = st(3.36, 3.93) * (1 - st(6.26, 6.88)),
    alpha = go(3.36, 6.75, u);
  let angle = T * (5 * alpha - 0.28 * sin(alpha * T));
  scene(
    848 - 191 * d - 133 * e + 211 * q,
    482 - 27 * b,
    1.083 + 0.19 * d + 0.14 * b - 0.36 * q,
    0.025 * cos(u * 5),
    0.69 - 0.22 * turn,
    M,
    0.69,
  );
  hero(0, x, 726, 323, 1, {
    lean: 0.06 - 0.37 * f,
    jump: 128 * bn(5.35, 5.93) + 111 * bn(6.18, 6.68),
    hit: f,
    swing: -0.26 + 0.45 * f,
    arm: -0.25 * d + 0.4 * f,
    squat: f * 0.49,
    run: bn(4.23, 4.72),
    nod: 0.19 * f,
  });
  for (const side of [-1, 1]) {
    const spin = angle + side * PI / 2;
    crescent(z, 505, 382, gold, spin, 0.58 * turn, 0.31);
  }
  whirlingPrince(
    z,
    720 + turn * 37 * sin(angle),
    321,
    angle,
    turn,
    225 * bn(3.56, 4.27) - 217 * bn(6.26, 6.89),
  );
  for (let [j, l] of M.entries()) {
    let X = [571, 529, 461, 382][j],
      Y = [555, 530, 594, 550][j];
    hitFX(X, Y, u - l, gold, j === 3 ? 1.08 : 0.77);
    spray(X, 711, u - l, gold, 48, 0.61);
    let p = go(l - 0.18, l + 0.19, u);
    if (p > 0 && p < 1)
      ribbon(X - 121, Y + 35, X + 425, Y - 33, (j % 2 ? 1 : -1) * 71, 17, gold, sin(p * PI), 16);
  }
  stun(x, 356 - 17 * cos(t * 7), st(6.37, 6.58));
  speed(gold, bn(3.73, 4.23) * 0.63, -1);
  frame();
}
// Split the original arm at the cuff so the wrist and shoulder can rotate separately.
function hammerRig(sprite, x, y, angle, strength) {
  const cx = 322 - x,
    cy = 224 - y;
  g.save();
  poly("#4d311e", [0, 0, cx, cy], 37, false);
  g.beginPath();
  g.moveTo(-39, -15);
  g.lineTo(18, -21);
  g.lineTo(37, 14);
  g.lineTo(14, 66);
  g.lineTo(-56, 58);
  g.closePath();
  g.clip();
  g.drawImage(sprite, -x, -y);
  back();
  at(cx, cy, angle, 1 + strength * 0.29);
  glow(46, -119, 108, gold, 0.48 * strength);
  g.beginPath();
  g.moveTo(-71, -202);
  g.lineTo(134, -206);
  g.lineTo(131, 97);
  g.lineTo(-37, 97);
  g.lineTo(-30, 9);
  g.lineTo(-5, -23);
  g.lineTo(5, -57);
  g.lineTo(-32, -83);
  g.closePath();
  g.clip();
  g.drawImage(sprite, -322, -224);
  if (strength > 0) star(90, -146, 18 * strength, hot, 1, t * 6);
  back();
}
function judgement() {
  const M = [9.32, 10.25, 11.42, 11.79],
    dash = st(8.68, 9.32),
    ret = st(11.67, 12.84);
  let contact1 = st(10.07, 10.25) * (1 - st(10.34, 10.72)),
    contact2 = st(11.15, 11.42) * (1 - st(11.55, 11.95)),
    p = contact1 + contact2;
  let prep1 = st(9.54, 9.99) * (1 - st(10.04, 10.29)),
    prep2 = st(10.38, 10.89) * (1 - st(11.12, 11.42)),
    charge = prep1 + prep2;
  let fly = st(9.5, 10.02) * (1 - st(11.55, 11.97));
  let x = 317 + 328 * dash + 82 * st(9.64, 10.24) + 57 * st(10.57, 11.37) - 161 * ret,
    z = 1088 - 98 * dash + 81 * st(10.32, 10.67) + 258 * st(11.61, 12.64);
  let hit = local([10.25, 11.42], 0.137),
    sm = st(9.43, 9.91) * (1 - ret);
  let y = 714 - 33 * st(11.53, 11.74) * (1 - ret),
    swing = -0.22 * dash - 0.76 * charge - 0.46 * p;
  let jump = 79 * bn(8.71, 9.32) + 213 * fly + 88 * prep2 + 22 * st(11.46, 11.71) * (1 - ret);
  let shield = st(8.55, 8.99) * (1 - st(9.37, 9.82));
  scene(
    788 + 68 * sm + 59 * st(10.27, 10.92),
    494 - 91 * sm - 54 * prep2,
    1.072 + 0.32 * sm - 0.19 * prep2,
    0.017 * cos(6 * u),
    0.66 - 0.26 * prep2,
    M,
    0.52,
  );
  glyph(1035, 714, 362, gold, st(10.48, 11.42) * (1 - ret), 0.26, t * 1.36);
  cracks(1062, 713, u - 11.79, aqua, 494);
  hero(1, z, y, 279, -1, {
    jump: 56 * bn(9.31, 9.78) + 128 * bn(11.7, 12.48),
    lean: -0.29 * dec(9.32, 0.2) - 0.15 * hit - 0.3 * bn(11.84, 12.67),
    hit: hit * 0.61,
    arm: 0.18 + 0.46 * hit,
    swing: -0.25 + 0.39 * hit,
    squat: st(10.25, 10.33) * (1 - st(10.38, 10.75)) + 1.53 * st(11.42, 11.58) * (1 - st(11.63, 11.98)),
    nod: 0.28 * hit,
    trail: 185 * bn(11.81, 12.69),
  });
  if (charge > 0) {
    const top = 346 - 158 * charge;
    lightning(x - 265, -64, x + 99, top, 0.61 * charge, aqua, 21);
    flare(x + 99, top, charge * 46, aqua);
  }
  if (sm) {
    for (let [j, m] of [10.25, 11.42].entries()) {
      const p = go(m - (j ? 0.28 : 0.18), m + 0.16, u),
        X = [989, 1069][j];
      if (p > 0 && p < 1) {
        const a = sin(PI * p);
        for (let k = -3; k <= 3; k++)
          ribbon(
            X - 191,
            206 - 31 * j,
            X + 9 * k,
            419,
            58 + k * 4,
            5 + 12 * (k === 0),
            k % 2 ? aqua : gold,
            a * 0.65,
          );
      }
    }
  }
  hero(0, x, 721, 334, 1, {
    jump,
    run: bn(8.65, 9.33),
    lean: 0.18 * dash - 0.22 * charge + 0.075 * p - 0.14 * ret,
    swing,
    arm: -0.18 + 0.51 * charge - 0.31 * shield,
    squat: bn(11.91, 12.21),
    power: 0.65,
    trail: 213 * bn(8.7, 9.38),
    reach: 13 * sm + 12 * charge,
    wrist: +0.36 * charge + 1.59 * p,
    force: sm * (0.43 + 0.55 * st(10.34, 11)),
  });
  dome(x, 558, 231, B, 0.71 * shield);
  orbit(x, 574, 236, B, shield, 0.43, -0.43);
  hitFX(841, 552, u - 9.32, aqua, 0.86);
  for (let [j, m] of [10.25, 11.42].entries()) {
    const X = [1009, 1071][j],
      H = 414;
    hitFX(X, H, u - m, j ? gold : aqua, j ? 0.82 : 0.61);
    spray(X, H, u - m, j ? gold : aqua, 75, 0.68);
    const q = pulse(u - m, 0.21);
    if (q > 0) ring(X, H, 55 + 173 * (1 - q), 6, hot, q, 0.28);
  }
  if (u > 11.42) {
    lightning(1391, -77, 1071, 445, dec(11.45, 0.112), B, 13);
    hitFX(1065, 710, u - 11.79, B, 1.31, true);
    ring(1064, 706, 31 + 708 * st(11.79, 12.49), 11, I, dec(11.79, 0.27));
  }
  stun(z, 350, st(12.29, 12.63));
  dome(x, 555, 229, B, st(11.98, 12.37) * 0.63);
  speed(I, 0.51 * prep2);
  frame();
}
function desert() {
  if (u < 7.05) sandRush();
  else judgement();
}

function bc(a, b) {
  return bn(a, b) ** 0.8;
}
// Cylindrical gold bands with a specular edge and moving engraving.
function ferrule(y, r, h) {
  const metal = grad(
    -r,
    0,
    r,
    0,
    "#552008",
    "#de7314",
    "#ffd078",
    "#fff8b4",
    "#e49715",
    "#a5420b",
    "#713012",
  );
  fill(metal, -r, y, 2 * r, h);
  fill("#fff1b8", -r, y, 2 * r, 2.3);
  fill("#702805", -r, y + h - 3, 2 * r, 3);
  at(0, y + h, 0, 1, 0.108);
  arc("#a34512", 0, 0, r);
  arc("#ffcf51", 0, 0, r, 5, 0, PI);
  back();
}
function celestialPillar(x, y, v, size) {
  if (v < 0.01) return;
  let k = step(0, 0.59, v),
    r = 78 * size,
    f = step(0, 0.88, v);
  at(x, y, 0.018 * cos(11 * t), 1, 1);
  glow(0, -218, r * 2.7, fire, 0.46, 2.4);
  fill(
    grad(-r, 0, r, 0, "#490b0c", "#a8210d", "#fa3813", "#ff7952", "#bf2013", "#820e08", "#380613"),
    -r,
    -1250,
    r * 2,
    1213,
  );
  fill("#ffd15a", -r, -1250, 4, 1172);
  fill("#ffba3f", r - 4, -1250, 4, 1172);
  for (let j = 0; j < 6; j++) {
    let Y = -314 - j * 155,
      chain = [];
    for (let i = 0; i <= 40; i++) {
      let a = (i * PI) / 40;
      chain.push(-r * cos(a), Y - (123 * a) / PI + 16 * sin(5 * a + t * 12));
    }
    poly("#6f100c", chain, 12, false);
    poly("#f46e24", chain, 6, false);
    ferrule(Y + 1, r + 4, 11);
  }
  ferrule(-277, r + 6, 18);
  ferrule(-233, r + 2, 42);
  ferrule(-199, r + 11, 126);
  for (let j = 0; j < 5; j++) {
    let s = (j / 5 + t * 0.73) % 1,
      w = sin(PI * s),
      X = -(r + 8) * cos(PI * s);
    at(X, -133, 0, w * 0.94, 0.9);
    poly("#842c0d", [-41, -51, 0, -38, 39, -51, 29, -4, 6, 44, -7, 44, -34, -4]);
    poly("#ffc641", [-35, -45, 0, -32, 33, -45, 20, -1, 3, 33, -6, 33, -25, -8]);
    poly("#b73a13", [0, -24, 17, -4, 0, 18, -17, -4]);
    star(0, -4, 23, "#fff8ad");
    back();
  }
  ferrule(-85, r + 7, 29);
  ferrule(-58, r + 15, 35);
  ferrule(-25, r + 10, 19);
  at(0, -6, 0, 1, 0.13);
  arc("#ffac2f", 0, 0, r + 10);
  arc("#fff298", 0, 0, r * 0.86, 8);
  back();
  for (let i = 0; i < 9; i++) {
    let p = (i / 9 + t * 1.53) % 1;
    ribbon((r + 9) * cos(i * 7), -540 * p - 175, (r + 12) * cos(i * 7), -604 * p + 14, 20, 6, hot, 0.49 * f);
  }
  if (k) orbit(0, -70, 154, gold, k, 0.19, 0.026, 4);
  back();
}
function ruyiStrike() {
  const M = [4.48, 4.87, 5.22, 6.25],
    f = local(M),
    charge = st(3.29, 3.91),
    finish = st(5.79, 6.26),
    out = st(6.31, 6.99);
  const x = 501 - 150 * st(4.42, 5.42) - 227 * st(6.14, 6.61),
    z = 1187 - 225 * charge + 117 * st(5.01, 5.72) - 282 * finish + 144 * out;
  scene(
    790 - 165 * finish - 55 * charge,
    487 - 64 * bn(5.24, 6.26),
    1.06 + 0.085 * charge + 0.047 * finish - 0.179 * out,
    0.025 - 0.051 * charge + 0.042 * finish,
    0.68 - 0.28 * st(5.23, 5.93) + 0.16 * out,
    M,
  );
  const a = st(5.15, 5.78) * (1 - st(6.68, 7.09)),
    X = 437;
  glyph(X, 727, 309, gold, a * 0.9, 0.27, 3 * t);
  glyph(X, 135, 241, gold, a, 0.28, -2 * t);
  orbit(X, 136, 288, R, a, 0.26, -0.02);
  drift(X, 832, 188, 831, gold, a, -1, 117);
  for (let [j, l] of M.entries()) {
    let v = u - l,
      xx = [643, 531, 461, X][j];
    cracks(xx, 720, v, R, j === 3 ? 668 : 285);
    if (j === 3) continue;
    let k = step(-0.59, -0.04, v),
      jump = sin(k * PI),
      alpha = step(-0.67, -0.38, v) * (1 - step(0.02, 0.36, v)),
      X0 = 1248 - (1250 - xx) * k;
    if (alpha > 0) {
      g.save();
      fade(alpha * 0.69);
      hero(3, X0, 704, 274, -1, {
        power: 1,
        swing: -1.02 * jump + 0.29 * k,
        jump: jump * 273,
        lean: 0.21 * k,
        trail: -164 * jump,
        arm: -0.4 * jump,
      });
      back();
    }
  }
  let h = bc(5.32, 6.25);
  hero(3, z, 722, 328, -1, {
    jump: 252 * h + 81 * bn(3.35, 4.2),
    lean: -0.24 * h + 0.41 * dec(6.25, 0.31),
    swing: -1.24 * h + 0.26 * f,
    arm: 0.43 * h,
    seal: charge - finish,
    run: bn(3.3, 4.01),
    trail: -242 * bn(5.89, 6.3),
  });
  let p = go(5.34, 6.25, u),
    Y = -168 + 886 * p ** 1.87 - 66 * bn(6.25, 6.44);
  if (u > 5.33) {
    g.save();
    fade(a);
    for (let j of [-1, 1]) {
      ribbon(X + 152 * j, -75, X + 107 * j, Y - 40, 45 * j, 19, gold, 0.85, 14);
      lightning(X + 174 * j, -22, X + 87 * j, Y - 65, 0.45 * p, fire, j * 82);
    }
    for (let j = 0; j < 4; j++) {
      const v = (p * 1.7 + j / 4) % 1;
      orbit(X, Y - v * 675, 144 + 56 * v, hot, sin(v * PI), 0.29, 0.11, 3);
    }
    celestialPillar(X, Y, p, 0.47 + 0.56 * st(5.62, 6.1));
    back();
  }
  hero(2, x, 731, 302, 1, {
    lean: 0.11 - f * 0.34 - 0.27 * bn(6.22, 6.77),
    jump: 173 * bc(6.23, 6.84) + 55 * bn(4.46, 4.85) + 72 * bn(4.87, 5.32),
    swing: -0.19 + 0.47 * f,
    arm: 0.22 * f,
    squat: f * 0.61,
    hit: f,
    trail: -168 * bn(6.21, 6.63),
  });
  for (let [j, l] of M.entries()) {
    let xx = [643, 531, 461, X][j];
    if (j !== 3) arcSlash(xx + 112, 550, 220, R, 3.34, go(l - 0.32, l + 0.21, u), 1.04);
    hitFX(xx, 714, u - l, j === 3 ? fire : R, j === 3 ? 1.5 : 0.82, true);
    if (j === 3) {
      spray(X, 708, u - l, gold, 146, 1.27);
      for (let k = 0; k < 3; k++)
        ring(X, 718, 24 + (650 + k * 135) * step(l, l + 0.57, u), 12 - 3 * k, hot, dec(l, 0.23), 0.23);
    }
  }
  stun(x, 369, st(6.48, 6.89));
  frame();
}
// A long segmented bamboo shaft follows the palm through the low and rising arcs.
function caneRod(span, weight, small = false) {
  at(0, 0, 0, 1, weight);
  const r = small ? 8 : 14;
  fill(
    grad(0, -r, 0, r, "#332b08", "#b8e030", "#f3ff97", "#749d15", "#344712", "#17320b"),
    -103,
    -r,
    span + 101,
    2 * r,
  );
  for (let j = -99; j < span - 12; j += 69) {
    fill("#293715", j, -r - 2, 8, 2 * r + 4);
    fill("#b7cc40", j + 2, -r - 2, 4, 2 * r + 2);
    fill("#feffbc", j + 3, -r, 2, 10);
  }
  for (let j of [-107, span - 32]) {
    at(j, 0, -PI / 2);
    ferrule(0, r + 3, 31);
    ferrule(6, r + 5, 4);
    ferrule(24, r + 5, 6);
    back();
  }
  fill("#e3351b", -38, -r - 2, 26, 2 * r + 3);
  fill("#de5314", 26, -r - 2, 13, 2 * r + 3);
  glow(span, 0, 80, G, 0.66);
  star(span, 0, 28, hot, 0.88, t * 6);
  back();
}
function pandaGrip(sprite, x, y, rot, span) {
  at(347 - x, 97 - y, rot);
  caneRod(span, 1);
  back();
  g.save();
  g.beginPath();
  g.moveTo(-6, -41);
  g.lineTo(52, -49);
  g.lineTo(97, -26);
  g.lineTo(87, 33);
  g.lineTo(59, 89);
  g.lineTo(-39, 63);
  g.closePath();
  g.clip();
  g.drawImage(sprite, -x, -y);
  back();
}
function stalk(x, y, r, h, a, k) {
  if (k <= 0.01) return;
  at(x, y, a, 1, 1);
  fade(k);
  let b = h * k;
  fill(grad(-r, 0, r, 0, "#0b5c44", "#39b64d", "#c4fd84", "#4eae2f", "#126739"), -r, -b, 2 * r, b);
  for (let j = 0; j < b - 12; j += 58) {
    fill("#6cd184", -r - 1, -b + j, 2 * r + 2, 7);
    fill("#cff985", -r - 1, -b + j, 2 * r + 2, 2);
    for (let d of [-1, 1]) {
      at(d * r, -b + j + 8, -0.34 * d, d, 1);
      poly("#68d047", [0, 0, 9, -16, 46, -25, 22, -4]);
      poly("#e4ff9c", [0, 0, 46, -25, 18, -7]);
      back();
    }
  }
  glow(0, -b, r * 5, mint, 0.53);
  back();
}
function risingStaff() {
  const M = [9.21, 9.67, 10.19, 10.83, 11.73, 12.03],
    f = local(M),
    a = st(8.64, 9.21),
    b = st(9.34, 10.18),
    out = st(12.04, 12.89);
  const x = 327 + 311 * a + 125 * b + 59 * st(10.33, 11.71) - 133 * out,
    z = 1091 + 152 * b + 139 * out;
  const fling = bc(10.79, 11.6),
    finalJump = bc(11.71, 12.8);
  const sweep =
    st(9.12, 9.32) * (1 - st(9.34, 9.59)) +
    0.76 * st(9.59, 9.78) * (1 - st(9.79, 10.08)) +
    0.75 * st(10.1, 10.29) * (1 - st(10.24, 10.61)) +
    st(10.66, 11.0) * (1 - st(10.99, 11.45)) +
    st(11.54, 11.93) * (1 - st(12.26, 12.69));
  const dip = st(8.56, 8.93) * (1 - sweep) * (1 - out),
    ang = 0.09 + 0.54 * dip - 1.105 * sweep;
  const lift = fling * 175 + finalJump * 125;
  scene(
    794 + 198 * b - 139 * out,
    496 - 101 * fling - 64 * finalJump,
    1.12 + 0.099 * a - 0.127 * fling - 0.166 * out,
    -0.029 + 0.066 * b - 0.069 * sweep,
    0.58,
    M,
    0.59,
  );
  glyph(1009, 712, 351, G, 0.54 * st(9.8, 10.6) * (1 - out), 0.29);
  for (let j = 0; j < 13; j++) {
    let v = u - 11.55 - 0.044 * j;
    stalk(
      906 + 41 * j,
      738 + 33 * cos(8 * j),
      9 + rand(j) * 8,
      84 + rand(j + 8) * 237,
      0.49 * rand(j + 56) - 0.23,
      step(0, 0.29, v) * (1 - step(0.66, 1.22, v)),
    );
  }
  hero(3, z, 714, 308, -1, {
    swing: -0.19 - 0.33 * f,
    arm: -0.23 + 0.45 * f,
    hit: f,
    lean: -0.31 * f - 0.24 * fling - 0.2 * finalJump,
    jump:
      fling * 296 + finalJump * 318 + 89 * bn(9.19, 9.67) + 101 * bn(9.69, 10.18) + 105 * bn(10.21, 10.69),
    trail: 159 * finalJump,
  });
  for (let [j, m] of M.entries()) {
    let prog = go(m - (j === 4 ? 0.31 : 0.205), m + 0.13, u);
    if (prog <= 0 || prog >= 1) continue;
    let theta = 0.72 - 1.86 * prog,
      X = x + 168,
      H = 562 - lift,
      dx = X + 265 * cos(theta),
      dy = H + 265 * sin(theta);
    for (let k = 0; k < 8; k++) {
      let r = 229 + 11 * k;
      g.save();
      g.globalCompositeOperation = "lighter";
      arc(al(k % 3 ? G : hot, 0.72 * sin(prog * PI)), X, H, r, k % 3 ? 4 : 9, theta, theta + 1.51 * prog);
      back();
    }
    glow(dx, dy, 108, G, 0.56);
    crescent(X, H, 338, mint, theta + 2.95, prog, 0.91);
    spray(X + 197, 711, u - m + 0.171, mint, 41, 0.63);
  }
  hero(2, x, 733, 311, 1, {
    swing: -0.265 * f + (0.17 * lift) / 157,
    arm: 0.36 * dip - 0.29 * sweep,
    run: bn(8.57, 9.18),
    jump: lift,
    lean: 0.079 + 0.14 * dip - 0.19 * sweep,
    trail: 193 * bn(8.57, 9.25) - 113 * bn(12.11, 12.89),
    power: 0.64,
    squat: 0.59 * dip,
    cane: ang,
    stretch: 294 + 35 * b,
  });
  for (let [j, l] of M.entries()) {
    let X = [999, 1052, 1152, 1131, 1137, 1223][j],
      H = [477, 507, 476, 443, 443, 277][j];
    if (j === 4 || j === 2 || j === 3) leaves(X, H, u - l, jade, 1.18, 64);
    if (j === 4 || j === 3) leaves(X - 99, 691, u - l + 0.13, mint, 0.92, 38);
    hitFX(X, H, u - l, j % 2 ? G : mint, j === 4 ? 1.16 : 0.66);
  }
  stun(z, 373, st(12.59, 12.94));
  frame();
}
function bamboo() {
  if (u < 7.05) ruyiStrike();
  else risingStaff();
}
function wisp(x, y, r, c, alpha, ang) {
  if (alpha <= 0.01) return;
  at(x, y, ang, r / 60);
  fade(alpha);
  glow(0, 0, 135, c, 0.83);
  for (let j = 0; j < 3; j++)
    ribbon(-12 + j * 11, 28, 27 * sin(t * 11 + j) + j * 20, 170, 24 * sin(7 * t + j), 23, c, 0.51, 18);
  arc("#162353", 0, 0, 48);
  arc(c, 0, 0, 48, 4);
  poly(c, [-38, -11, -4, 4, -22, 16, -31, 10]);
  poly(c, [38, -11, 4, 4, 22, 16, 31, 10]);
  poly(c, [-19, 24, -9, 31, 0, 22, 9, 31, 19, 24, 10, 39, -10, 39]);
  glow(0, -7, 58, c, 0.32);
  back();
}
function palm(x, y, sz, f) {
  if (f <= 0) return;
  at(x, y, -0.15, sz);
  fade(f);
  let p = [
    -82, 96, -111, 36, -179, -66, -179, -91, -159, -94, -115, -49, -89, -41, -124, -175, -118, -198, -99,
    -204, -80, -182, -55, -75, -52, -238, -40, -255, -20, -253, -14, -225, -8, -84, 12, -273, 28, -282, 47,
    -277, 53, -257, 34, -84, 80, -225, 103, -229, 117, -213, 110, -185, 83, -56, 109, -143, 126, -151, 143,
    -139, 118, 8, 96, 65, 75, 116, 64, 153, -53, 154,
  ];
  glow(0, -14, 276, violet, 0.53);
  poly(grad(0, -262, 0, 177, "#9effffcf", "#794bfbc9", "#36137af0", "#a064ff2a"), p);
  poly("#cbfaff", p, 3);
  g.globalCompositeOperation = "lighter";
  poly(al(violet, 0.38), p, 15);
  glyph(0, 0, 88, aqua, 0.74, 1, 4 * t);
  star(0, 0, 58, L, 0.68, t);
  for (let [a, b] of [
    [-107, -187],
    [-36, -241],
    [31, -272],
    [99, -216],
    [128, -136],
  ]) {
    flare(a, b, 13, aqua);
    ribbon(a, b, 0, 0, 16, 7, aqua, 0.62);
  }
  back();
}
function phantom() {
  if (u < 7.05) {
    let M = [4.64, 5.07, 5.56, 6.27],
      f = local(M),
      a = st(3.43, 4.55),
      h = bc(3.37, 5.97),
      b = st(5.54, 6.27),
      e = st(6.32, 6.97);
    let x = 501 - 98 * a - 116 * b,
      z = 1186 - 105 * a + 146 * b;
    scene(
      814 - 141 * a + 116 * e,
      473 - 51 * h,
      1.056 + 0.142 * a + 0.064 * b - 0.24 * e,
      -0.021 + 0.071 * b,
      0.51,
      M,
    );
    rain(0.83);
    glow(z, 372, 492, violet, 0.54);
    hero(5, z, 725, 350, -1, {
      jump: h * 174,
      swing: -0.63 * a + 0.49 * b,
      arm: 0.63 * a - 0.24 * b,
      lean: -0.17 + 0.38 * dec(5.69, 0.32),
      seal: 0.67,
      power: 0.65,
      nod: -0.14 * a + 0.23 * b,
    });
    glyph(x, 733, 262, violet, a * (1 - e), 0.3, t * 2.74);
    hero(4, x, 736, 312, 1, {
      jump: bc(5.49, 6.57) * 178,
      hit: f,
      lean: 0.11 - 0.37 * f - 0.17 * b,
      swing: -0.25 - 0.22 * f,
      arm: 0.21 * f,
      squat: f * 0.68,
      run: bn(3.67, 4.55),
    });
    for (let j = 0; j < 3; j++) {
      let target = M[j],
        p = go(target - 0.81, target, u),
        X = mix(z - 81, x + 49, p),
        H = mix(356, 552, p) - sin(p * PI) * [216, 71, -162][j],
        q = step(0, 0.22, p) * (1 - step(0.93, 1, p));
      if (q > 0) {
        ribbon(X, H, z - 87, 351, -91 + 106 * j, 31, violet, q * 0.79, 32);
        wisp(X, H, 48, violet, q, 1.27);
      }
      hitFX(x + 49, 536, u - target, violet, 0.79);
    }
    let p = st(5.37, 6.27),
      q = st(5.35, 5.79) * (1 - st(6.25, 6.49)),
      X = mix(z - 185, x + 66, p),
      H = 237 + 266 * p - 124 * sin(PI * p);
    for (let j = 0; j < 7; j++) {
      let a = (j * T) / 7 + 3 * t,
        xx = X + 229 * cos(a),
        yy = H - 42 + 218 * sin(a);
      wisp(xx, yy, 25 + 11 * sin(2 * t + j), j % 2 ? violet : aqua, q, 0.32 * sin(a * 2));
    }
    orbit(X, H - 21, 180, violet, q * 0.64, 0.89, t * 3, 3);
    drift(X, H + 161, 202, 478, violet, q, 1, 124);
    for (let side of [-1, 1]) {
      ribbon(739, 153, X, H, side * (102 + 32 * sin(t * 9)), 12, violet, q * 0.73, 42);
      lightning(X + 107 * side, H, X + 265 * side, H + 154, q * 0.41, violet, side * 7);
    }
    palm(X, H, 0.68 + 0.51 * p, q);
    hitFX(393, 607, u - 6.27, violet, 1.59, true);
    drift(x, 706, 243, 563, violet, q);
    rain(0.77, true);
    frame();
    return;
  }
  let M = [9.54, 10.31, 10.48, 10.66, 10.81, 11, 11.23, 11.43, 11.58, 12.28],
    f = local(M, 0.1),
    a = st(8.55, 9.43),
    h = bc(8.69, 9.94),
    b = st(9.6, 10.29),
    e = st(11.38, 12.28),
    k = st(12.4, 13.43);
  let x = 390 + 81 * a - 129 * b,
    z = 1124 + 193 * st(10.16, 12.61);
  if (u < 9.95) {
    scene(642 + 231 * b, 431 - 73 * h, 1.36 - 0.26 * b, -0.05, 0.32, [9.54]);
    rain(0.92);
    glyph(x, 456 - h * 111, 303, G, 0.58, 1, t * 1.17);
    hero(4, x, 720, 375, 1, {
      jump: 171 * h,
      lean: -0.097 - 0.11 * a + 0.4 * st(9.45, 9.7),
      arm: 0.4 * a - 0.45 * st(9.4, 9.7),
      swing: -0.72 * a + 0.37 * dec(9.57, 0.2),
      power: 0.71,
      reach: 24 * a,
    });
    let X = x + 152,
      H = 545 - 281 * h;
    drift(X, H + 124, 167, 348, G, h);
    flare(X, H, 59 * h, G);
    for (let j = -6; j <= 6; j++) {
      let p = go(9.5 + 0.017 * abs(j), 9.99 + 0.017 * abs(j), u);
      if (p > 0) arrow(X, H, 973 + j * 89, -211, p, j % 2 ? G : mint, 1.21);
    }
    hitFX(X, H, u - 9.54, jade, 0.88);
    rain(1, true);
    frame();
    return;
  }
  scene(852 + 96 * e, 477 - 57 * e, 1.045 + 0.084 * b - 0.086 * k, 0.036 - 0.052 * e, 0.42, M, 0.36);
  rain(1 - k * 0.76);
  glyph(z, 723, 313, G, b * (1 - k), 0.27, t * 1.32);
  lightning(691, -96, z, 682, dec(10.37, 0.17) * 0.89, aqua, 72);
  hero(4, x, 707, 295, 1, {
    swing: -0.22 - 0.31 * e + 0.46 * dec(12.23, 0.35),
    arm: 0.41 * e,
    run: bn(10.1, 10.66),
    lean: 0.14 + 0.14 * dec(12.26),
    jump: 100 * bn(11.54, 12.87),
  });
  hero(5, z, 721, 336, -1, {
    jump: 79 * bn(10.09, 10.68) + 99 * bn(12.25, 12.98),
    lean: -0.14 - 0.24 * f,
    hit: 0.83 * f,
    swing: -0.31 + 0.29 * f,
    arm: 0.32 - 0.26 * f,
  });
  for (let [j, m] of M.slice(1, -1).entries()) {
    let X = 1100 + 143 * rand(j + 2),
      Y = 513 + 136 * rand(j + 38);
    for (let i = -2; i < 3; i++) {
      let dest = X + i * 109,
        p = go(m - 0.45 + 0.026 * i, m + 0.026 * i, u);
      if (p > 0)
        arrow(
          dest - 344 + -106 * rand(j + 8 * i),
          -188,
          dest,
          Y + 92 * rand(j + i),
          p,
          i % 2 ? jade : mint,
          i ? 0.72 : 1.32,
        );
    }
    spray(X, 719, u - m, j % 2 ? aqua : jade, 43, 0.85, true);
    ring(X, 721, 24 + 167 * step(0, 0.61, u - m), 4, aqua, dec(m, 0.32), 0.18);
    hitFX(X, Y, u - m, G, 0.52);
    leaves(X, Y, u - m, jade, 0.68, 14);
  }
  let p = go(11.88, 12.28, u);
  lightning(1173, -74, z - 56, 658, dec(12.28, 0.2), aqua);
  if (p > 0) {
    let X = mix(212, 1220, p),
      H = mix(-42, 567, p);
    ribbon(X - 732, H - 443, X, H, -36, 32, G, 1 - st(12.24, 12.52));
    for (let side of [-1, 1])
      ribbon(212, -42, X, H, side * 52, 12, mint, sin(PI * p), 68 * sin(23 * t));
    arrow(212, -42, 1220, 567, p, aqua, 2.35);
  }
  spray(1220, 703, u - 12.28, I, 148, 1.39, true);
  hitFX(1220, 579, u - 12.28, jade, 1.45, true);
  leaves(1220, 569, u - 12.28, mint, 1.45, 105);
  rain(1 - k * 0.74, true);
  frame();
}
function embers(x, y, r, h, f, n = 145) {
  if (f <= 0) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  fade(f);
  for (let i = 0; i < n; i++) {
    let k = rand(i + 998),
      q = (t * (0.4 + 1.2 * k) + rand(i + 43)) % 1,
      a = rand(i + 56),
      b = sin(q * PI),
      X = x + (2 * a - 1) * r + 74 * q * sin(4 * q + i) + 25 * sin(i * 7 + q * 5),
      H = y - h * q + 42 * sin(i),
      w = b * (1 + 2.5 * k);
    let dx = 5 * sin(q * 4 + i),
      dy = 3 + 11 * k;
    poly(al(i % 4 ? fire : hot, b), [X, H, X - dx, H + dy], w + 0.1, false);
    if (i % 4 === 0) glow(X, H, w * 5, fire, 0.73);
  }
  back();
}
function flame(x, y, size, seed, rot = 0) {
  at(x, y, rot, size / 100);
  let p = sin(seed + 12 * t),
    q = cos(9 * t + seed * 7);
  for (let j = 0; j < 3; j++) {
    let w = [1, 0.68, 0.39][j],
      h = [1, 0.81, 0.49][j],
      v = p * (16 - 2 * j);
    g.beginPath();
    g.moveTo(0, 7);
    g.bezierCurveTo(-45 * w, 2, -12 * w + v * 0.36, -38 * h, -25 * w - v * 0.29, -56 * h);
    g.quadraticCurveTo(-13 * w, -53 * h, -10 * w, -39 * h);
    g.bezierCurveTo(-15 * w - v, -62 * h, 28 * w + v, -78 * h, (7 + v) * w, (-101 + 16 * q) * h);
    g.bezierCurveTo((42 + v) * w, -73 * h, -6 * w, -47 * h, 16 * w, -34 * h);
    g.quadraticCurveTo(26 * w, -42 * h, 22 * w, -54 * h);
    g.bezierCurveTo(39 * w, -33 * h, 40 * w, 4, 0, 7);
    g.fillStyle = ["#fa3214bb", "#ff9d0bf5", "#fff49adf"][j];
    g.fill();
  }
  back();
}
function flames(x, y, r, h, a) {
  if (a <= 0.01) return;
  g.save();
  fade(a);
  glow(x, y - 17, r * 1.67, fire, 0.51, 0.48);
  for (let j = 0; j < 24; j++) {
    let k = (j / 23 - 0.5) * 2,
      v = rand(j + 41),
      xx = x + r * k;
    flame(
      xx,
      y + 14 * sin(5 * j),
      (h * (0.29 + 0.68 * v) + 22 * sin(t * 11 + j)) * (1 - 0.69 * abs(k)),
      j * 2.1,
      0.19 * sin(j + t * 6),
    );
  }
  embers(x, y, r, h * 2.3, 0.9, 83);
  back();
}
function rock(x, y, r, angle, j) {
  at(x, y, angle, r / 52);
  glow(0, 0, 166, fire, 0.76);
  for (let i = 0; i < 18; i++) {
    let p = (t * 2.3 + rand(i + j)) % 1,
      k = 1 - p;
    glow(-280 * p, 29 * sin(7 * p + i) * k, 47 * k + 9, fire, 0.46 * k);
    if (i % 3 === 0) flame(-207 * p, (rand(i) - 0.5) * 76, 132 * k + 42, i + j, -PI / 2);
  }
  for (let i = 0; i < 39; i++) {
    let p = (t * 1.61 + rand(i + 18)) % 1,
      k = rand(i + j * 3),
      Y = (k - 0.5) * (59 + 134 * p);
    poly(
      al(i % 4 ? gold : hot, 1 - p),
      [-p * 316, Y, -p * 316 - 19 - 71 * k, Y * (1 + 0.11 * k)],
      1 + 2 * k,
      false,
    );
  }
  at(0, 0, t * 4 + j);
  poly("#772821", [-52, 6, -33, -38, 6, -48, 43, -22, 52, 21, 13, 52, -23, 46]);
  poly("#ffbe37", [-52, 6, -33, -38, 6, -48, 43, -22, 52, 21, 13, 52, -23, 46], 6);
  poly("#38172c", [-39, -2, -24, -34, 11, -40, 14, -16, -14, -4, -2, 23, -20, 36]);
  poly("#fa5623", [16, -25, 32, -14, 35, 13, 8, 34, -6, 12]);
  poly(hot, [-40, 25, -19, 4, 7, 8, 14, -14, 41, -26], 3.2, false);
  back();
  back();
}
function inferno() {
  if (u < 7.05) {
    let M = [4.26, 4.69, 5.08, 5.42, 5.71, 6.26],
      f = local(M),
      h = bc(3.31, 6.84),
      b = st(5.35, 6.31);
    let x = 507 - 196 * st(4.06, 4.59) + 285 * st(4.64, 5.3) - 233 * st(5.43, 6.54),
      z = 1199 - 72 * h;
    scene(772 - 102 * b, 461, 1.036 + 0.103 * b, -0.031 + 0.06 * b, 0.42 - 0.23 * h, M, 0.71);
    glow(x, 536, 693, fire, 0.38);
    glyph(z, 405 - h * 149, 256, fire, 0.74 * h, 1, t * 1.43);
    glyph(569, 92, 398, gold, h, 0.233, 2.21 * t);
    orbit(569, 94, 387, fire, h, 0.22, 0.02);
    for (let [j, m] of M.entries()) {
      let X = [602, 304, 733, 511, 856, 391][j],
        H = 717 - 65 * (j % 2),
        a = u - m;
      if (a >= 0) {
        cracks(X, H, a, fire, 316);
        flames(X, H, 156, j === 5 ? 283 : 168, 1 - step(0.35, 1.39, a));
      }
    }
    hero(7, z, 727, 353, -1, {
      jump: h * 144,
      swing: -0.68 * h + 0.59 * f,
      arm: 0.76 * h - 0.62 * f,
      nod: -0.13 * h + 0.16 * f,
      lean: -0.075 * h + 0.197 * f,
      power: 0.7,
    });
    hero(6, x, 745, 308, 1, {
      jump: 141 * bn(4.19, 4.89) + 114 * bn(4.94, 5.53) + 137 * bn(6.24, 6.93),
      lean: 0.2 - 0.36 * f,
      swing: -0.62 * bn(4.13, 4.81) + f * 0.2,
      arm: -0.28 * f,
      hit: f,
      trail: -213 * bn(4.07, 4.51) + 212 * bn(4.69, 5.31),
    });
    for (let [j, m] of M.entries()) {
      let X = [602, 304, 733, 511, 856, 391][j],
        H = 717 - 65 * (j % 2),
        a = u - m,
        p = go(m - (j === 5 ? 0.73 : 0.51), m, u);
      if (p > 0 && p < 1) {
        const xx = X + 328 * (1 - p * p), yy = mix(-117, H, p * p);
        glow(xx, yy, j === 5 ? 295 : 149, fire, p * 0.86);
        for (let side of [-1, 1])
          ribbon(xx + 184 + 46 * side, yy - 466, xx, yy, side * 72, 17, gold, p, 28);
      }
      if (p > 0 && p < 1)
        rock(mix(X + 328, X, p * p), mix(-117, H, p * p), j === 5 ? 92 : 33 + 22 * rand(j), 1.96, j);
      if (p > 0 && p < 1) torchTrail(mix(X + 328, X, p * p), mix(-117, H, p * p), 1.96, 1);
      spray(X, H, a, gold, 77, j === 5 ? 1.42 : 0.86);
      hitFX(X, H, a, fire, j === 5 ? 1.46 : 0.83, true);
    }
    embers(709, 853, 824, 766, 0.94, 264);
    frame();
    return;
  }
  let M = [9.34, 9.98, 10.5, 11.14, 11.92, 12.39],
    f = local(M),
    a = st(8.59, 9.33),
    b = st(9.54, 10.41),
    h = bc(9.77, 10.86),
    e = st(11.29, 11.93),
    q = st(12.46, 13.36);
  let x = 351 + 498 * a - 336 * b + 423 * e - 389 * q,
    z = 1148 + 146 * b - 60 * e + 200 * st(12.23, 13.04);
  scene(
    798 + 168 * a - 105 * b + 73 * e,
    479 - 87 * h,
    1.04 + 0.11 * a - 0.09 * b + 0.09 * e - 0.12 * q,
    0.06 * sin(3.6 * t),
    0.48,
    M,
    0.63,
  );
  flames(738, 742, 687, 117, 0.84 * (1 - q));
  glyph(993, 733, 362, fire, e, 0.27);
  let J = 125 * bn(8.64, 9.44) + 232 * h + 153 * bn(11.5, 12.52);
  for (let [i, j] of [-1, 1].entries()) {
    let p = st(9.49 + 0.3 * i, 10 + 0.5 * i) - st(10.12 + 0.5 * i, 10.8 + 0.5 * i),
      X = mix(x + 41 * j, z - 72, p),
      H = mix(660 - J, 486, p) - j * 106 * sin(p * PI);
    glow(X, H, 181, fire, 0.6);
    orbit(X, H, 92 + 58 * p, gold, 1, 0.94, t * 5, 4);
    for (let spoke = 0; spoke < 6; spoke++) {
      const a = spoke * PI / 3 + j * 9 * t;
      const r = 89 + 55 * p;
      ribbon(X, H, X + r * cos(a), H + r * sin(a), 37 * j, 10, hot, 0.86);
    }
    arcSlash(X, H, 124 + 61 * p, fire, t * 7, 0.68, 0.91);
    ribbon(X - 172 - 225 * p, H + 59, X, H, 35 * j, 24, fire, 0.93, 28);
    embers(X, H, 88, 152, 0.9, 46);
  }
  hero(7, z, 742, 347, -1, {
    arm: 0.26 * f,
    swing: -0.48 * f,
    lean: -0.35 * f - 0.16 * b,
    jump: 135 * bn(9.36, 10.16) + 119 * bn(11.99, 12.97),
    hit: f,
  });
  hero(6, x, 736, 318, 1, {
    lean: 0.28 - 0.31 * h - 0.19 * q,
    jump: J,
    swing: -0.51 + 0.67 * f,
    arm: 0.38 - 0.61 * f,
    spin: T * st(9.62, 10.46),
    trail: 341 * (bn(8.63, 9.36) + bn(11.3, 11.98)) - 212 * bn(12.49, 13.32),
  });
  for (let [j, m] of M.entries()) {
    let X = [1013, 1114, 1203, 1138, 1126, 1278][j],
      H = [524, 383, 559, 534, 457, 605][j];
    if (j === 3) {
      let p = go(10.69, 11.14, u);
      if (p > 0 && p < 1) rock(mix(643, X, p), mix(372, H, p), 48, 0.38, 7);
    }
    arcSlash(
      X - 72,
      H,
      j === 5 ? 373 : 236,
      j % 2 ? gold : fire,
      j % 2 ? 0.32 : -0.56,
      go(m - 0.31, m + 0.32, u),
    );
    spray(X, H, u - m, fire, 59, 1.1);
    hitFX(X, H, u - m, fire, j === 5 ? 1.5 : 0.85, j === 5);
  }
  embers(779, 839, 823, 696, 0.91, 243);
  frame();
}
function featherWing(x, y, d, f) {
  at(x, y, 0.019 * d, d * (0.6 + 0.4 * f), 0.81);
  fade(0.77 * f);
  for (let j = 0; j < 13; j++) {
    let p = j / 12;
    at(0, 0, 0.91 * p - 0.2 + 0.12 * cos(t * 4 + 0.22 * j), 1 - 0.46 * p);
    let z = 382 - 69 * p + 17 * sin(3 * t + j * 0.42);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(121, -194, 194, -41, z, -246);
    g.quadraticCurveTo(327, -43, 33, 24);
    g.closePath();
    g.fillStyle = grad(0, 0, 372, -202, "#63ffab75", "#ffe99883", "#fffdd1dc");
    g.fill();
    g.strokeStyle = "#fffce09e";
    g.lineWidth = 1.6;
    g.stroke();
    ribbon(21, 4, z, -244, 38, 2, hot, 0.75);
    star(z, -244, 6 + 6 * cos(5 * t + j), L);
    back();
  }
  back();
}
function pluses(x, y, r, h, f) {
  if (f <= 0.005) return;
  for (let i = 0; i < 31; i++) {
    let p = (rand(i + 250) + t * (0.49 + 0.29 * rand(i + 61))) % 1,
      theta = t * 3.25 + T * rand(i + 11) + p * 3,
      dx = (0.56 + 0.52 * rand(i + 67)) * r * cos(theta),
      X = x + dx,
      H = y + 29 * sin(theta) - p * h;
    let z = (4 + 13 * rand(i + 128)) * sin(p * PI) ** 0.6;
    at(X, H, 0.1 * sin(t * 4 + i), z);
    fade(f * sin(p * PI) ** 0.7);
    glow(0, 0, 3.7, jade, 0.69);
    let pts = [
      -0.32, -1, 0.32, -1, 0.32, -0.32, 1, -0.32, 1, 0.32, 0.32, 0.32, 0.32, 1, -0.32, 1, -0.32, 0.32, -1,
      0.32, -1, -0.32, -0.32, -0.32,
    ];
    poly("#0b9145", pts, 0.29);
    poly("#86ff9b", pts);
    poly("#e4ffdd", pts, 0.1);
    back();
  }
}
function holy() {
  let M = [8.07, 8.48, 8.91, 9.67],
    k = st(7.49, 8.39),
    p = st(8.37, 9.28),
    q = st(9.96, 10.5);
  scene(774 + 26 * p, 443, 1.091 - 0.069 * k, 0.026 - 0.026 * k, 0.48 + 0.27 * k, [], 0);
  let y = 654 - holyLift();
  function holyLift() {
    return k * 141 - 72 * q;
  }
  glow(800, 311, 621, jade, 0.32);
  glyph(800, 329, 301, hot, k * 0.73, 1, t * 0.71);
  for (let d of [-1, 1]) featherWing(800, y - 184, d, k);
  for (let j = 0; j < 36; j++) {
    let X = 800 + 754 * (2 * rand(j) - 1),
      b = 1 + 32 * rand(j + 823),
      H = 506 + 261 * rand(j + 21);
    let a = (0.068 + 0.051 * sin(t * 4 + j)) * k;
    poly(grad(0, -23, 0, H, al(hot, a * 2), al(jade, a), al(hot, 0)), [
      X + 151,
      -121,
      X + b * 1.31 + 151,
      -121,
      X + b,
      H,
      X,
      H,
    ]);
  }
  hero(8, 800, 659, 351, -1, {
    jump: holyLift(),
    swing: -0.7 + 0.69 * k,
    arm: 0.51 * k,
    nod: -0.12 + 0.24 * p,
    lean: -0.16 + 0.2 * p,
    power: k,
    seal: 1,
  });

  for (let [j, [i, X, H]] of [
    [8, 800, y],
    [0, 369, 771],
    [7, 1237, 758],
  ].entries()) {
    let s = st(M[j] - 0.32, M[j]),
      e = dec(M[j], 0.31) + dec(9.67, 0.31);
    if (j > 0) {
      let d = j === 1 ? 1 : -1;
      hero(i, X, H, 298, d, {
        lean: -0.18 + 0.27 * s,
        squat: 0.99 * (1 - s),
        swing: 0.32 - 0.58 * s,
        arm: -0.2 + 0.4 * s,
        seal: 0.5 + 0.5 * k,
        jump: 32 * e,
        power: 0.42,
      });
      for (let l = -1; l <= 1; l++)
        ribbon(807, 369, X, H - 119, 122 * l, 7 + e * 11, l === 0 ? hot : G, (1 - q) * s * 0.75, l * 54);
    }
    if (!s) continue;
    glyph(X, H, 212, G, 0.82 * s, 0.27, 2 * t);
    orbit(X, H - 55, 202, jade, s, 0.29, 0.02);
    let color = j % 2 ? G : mint;
    for (let l = 0; l < 2; l++) {
      let pts = [];
      for (let a = 0; a <= 63; a++) {
        let p = a / 63,
          b = p * T * 1.13 + t * 4.99 + PI * l,
          r = 180 + 24 * sin(p * PI);
        pts.push(X + cos(b) * r, H - 402 * p + 41 * sin(b));
      }
      g.save();
      g.globalCompositeOperation = "lighter";
      fade(s * 0.63);
      poly(al(color, 0.34), pts, 11, false);
      poly(color, pts, 2.6, false);
      back();
    }
    glow(X, H - 98, 278, color, 0.52 * e);
    ring(X, H, 217 + 161 * (1 - e), 4 + 11 * e, jade, e, 0.364);
    magicDust(X, H, 418, hot, s);
    pluses(X, H, 203, 446, s);
    drift(X, H, 212, 515, hot, s, 1, 47);
    let a = go(M[j], M[j] + 1.52, u);
    if (a > 0 && a < 1) {
      at(X, H - (j ? 394 : 396) - 37 * a);
      fade(sin(a * PI) ** 0.49);
      txt("+ HP", 0, 0, 44, "#b7ff9c", 2, "Body", 6);
      back();
    }
  }
  motes(23, 121, 2.7);
  frame();
}
const formation = [
  [0, 437, 786, 232, 1],
  [1, 1174, 788, 226, -1],
  [2, 801, 424, 194, 1],
  [3, 1405, 656, 197, -1],
  [4, 598, 354, 179, 1],
  [5, 1259, 487, 188, -1],
  [6, 994, 369, 183, -1],
  [7, 329, 497, 201, 1],
  [8, 164, 663, 199, 1],
];
// Draw projectiles from the same moving anchors as the casters. Every volley
// has one release frame and one contact frame, even across different distances.
function salvo(rows, launch, tx, ty, sustained) {
  const age = t - launch;
  const charge = step(-0.81, -0.08, age);
  const reach = step(-0.18, 0.12, age);
  const flight = go(0, 0.4, age);
  const contact = age - 0.4;
  const hold = sustained ? 1 - step(1.36, 1.82, age) : 1 - step(0.39, 0.62, age);
  const force = charge * hold;
  const recoil = bump(0.38, 0.78, age);
  const sources = [];
  for (const [i, x, y, h, d] of [...rows].sort((a, b) => a[2] - b[2])) {
    const c = col(i);
    const jump = 36 * force + (sustained ? 0 : 66 * bump(0, 0.64, age));
    const base = y - jump + sin(4 * t + i) * 5;
    const dx = (reach * 26 - 13 * charge - 14 * recoil) * hold;
    const sx = x + d * dx;
    const sy = base - h * 0.49;
    shadow(x, y, h, 0, c, 0.73);
    glyph(x, y, h * 0.66, c, 0.52 + 0.39 * force, 0.29, d * t * 1.7);
    glow(sx, sy, h * 0.91, c, 0.28 + force * 0.42);
    pose(i, sx, base, h, d, {
      jump,
      lean: force * (0.44 * reach - 0.21 - 0.29 * recoil),
      swing: force * (-0.81 + 0.98 * reach - 0.19 * recoil),
      arm: force * (0.48 - reach * 0.79),
      nod: force * (0.14 - 0.33 * reach),
      reach: 14 * reach * hold,
      squat: 0.45 * charge * (1 - reach),
    });
    const x0 = sx + d * h * (0.31 + 0.16 * reach);
    const raise = sustained && (i === 0 || i === 1) ? 66 : 19;
    const y0 = sy + (ty - sy) * 0.12 - raise * reach * hold;
    sources.push([i, x0, y0, c]);
  }
  if (force <= 0) return;
  for (const [i, x, y, c] of sources) {
    const field = colors[i];
    const phase = 7 * t + i * 2.4;
    const radius = force * (41 + 6 * sin(phase));
    glow(x, y, radius * 2.81, c, 0.66);
    orbit(x, y, radius, field, force, 0.85, phase, 2);
    flare(x, y, radius * 0.48, field, force);
    if (!flight) continue;
    const X = mix(x, tx, flight), H = mix(y, ty, flight);
    const bend = sin(PI * flight) * (i % 2 ? 66 : -66);
    if (sustained) {
      const power = (0.72 + 0.21 * sin(phase) + 0.34 * recoil) * force;
      g.save();
      fade(0.78 * force);
      beam(x, y, X, H, c, 17 * power);
      for (const side of [-1, 1]) {
        const wave = side * (21 + 14 * sin(phase));
        ribbon(x, y, X, H, wave, 8 * power, field, 0.8 * force, 26 * cos(phase));
      }
      if (i === 0 || i === 3 || i === 4)
        bolt(x, y, X, H, c, 0.61 * force, 81 * i);
      back();
    } else {
      ribbon(x, y, X, H + bend, bend * 0.54, 23, c, force, sin(phase) * 26);
      flare(X, H + bend, 28 * force, field);
    }
    if (flight === 1) continue;
    if (i === 7 || i === 6) rock(X, H + bend, 28, atan2(ty - y, tx - x), i);
    else if (i === 4) arrow(x, y, tx, ty, flight, jade, 1.25);
    else if (i === 5) wisp(X, H + bend, 34, violet, 1, phase);
    else crescent(X, H + bend, 95, field, atan2(ty - y, tx - x), flight, 0.79);
  }
  for (let j = 0; j < 3; j++) {
    const a = 5.5 * t + j * T / 3;
    const r = (67 + 83 * flight) * force;
    orbit(tx, ty, r + 27 * j, C[j], force * flight, 0.54, a * 0.53, 2);
    sparks(tx, ty, C[j], contact, 1.25, 65);
    if (flight > 0) gem(tx + cos(a) * r, ty + sin(a) * r, 18 * force * flight, C[j], a);
  }
  flare(tx, ty, (38 + 56 * recoil) * flight * force, hot);
}

function melee() {
  const enter = st(0.11, 1.17);
  const slam = st(1.34, 3.41);
  const end = st(4.61, 5.99);
  const hits = [2.64, 4.09, 5.48];
  scene(
    800 + 36 * sin(u * 2) * slam,
    473 - 43 * enter + 34 * slam,
    1.31 - 0.3 * enter + 0.066 * slam + 0.036 * end,
    0.024 * sin(3 * u),
    0.74 - 0.53 * slam,
    hits,
    0.91,
  );
  for (const [j, x] of [216, 800, 1384].entries()) {
    const intensity = 0.46 * slam + 0.38 * local(hits);
    glow(x, 176, 528, C[j], intensity);
    lightning(x, -95, x + sin(j * 5) * 196, 339, local(hits) * 0.64, C[j], j * 27);
  }
  glyph(800, 581, 326, Y, 0.51, 0.35);
  if (u < 1.43) {
    for (const [i, x, y, h, d] of [...formation].sort((a, b) => a[2] - b[2])) {
      const k = st(0.03 * i, 0.74 + 0.032 * i);
      const jump = sin(PI * k);
      const dx = (x - 800) * 0.95 * (1 - k);
      const dy = (y - 549) * 1.48 * (1 - k);
      hero(i, x + dx, y + dy, h, d, {
        jump: jump * 131, run: jump, lean: 0.14 * jump, trail: -dx * 1.4 * jump, seal: 0.65,
      });
      if (jump > 0) ring(x, y, 192 * k, 6, col(i), jump);
    }
  } else {
    const contact = u < 3.27 ? hits[0] : u < 4.66 ? hits[1] : hits[2];
    const x = contact === hits[0] ? 748 : contact === hits[1] ? 871 : 800;
    const age = u - contact;
    salvo(formation, 57.5 + contact - 0.4, x, 493, false);
    hitFX(x, 493, age, hot, 1.23);
    cracks(x, 589, age, aqua, 628);
    debris(x, 612, age, gold, 1.38);
    for (const side of [-1, 1]) {
      crescent(x, 493, 408, side > 0 ? G : R, t * 6 + side * PI / 2, go(-0.1, 0.58, age), 0.57);
    }
    speed(I, local(hits, 0.23) * 0.64);
  }
  frame();

  let f = st(0.54, 0.93) * (1 - st(1.66, 2.16));
  if (f) {
    at(800, 120, 0, 1 + 0.14 * (1 - f));
    fade(f);
    glow(0, 0, 566, ink, 0.98, 0.39);
    title("HỖN CHIẾN", 0, -4, 76);
    deco(0, 61, 298, Y);
    back();
  }
}
// Vanishing points are distributed over a staggered arc so all nine figures are visible.
const arrivals = [
  [0, 310, 822, 242, 1, 2],
  [1, 1293, 822, 239, -1, 5],
  [2, 808, 824, 225, -1, 4],
  [3, 1445, 611, 190, -1, 6],
  [4, 594, 677, 170, 1, 3],
  [5, 1304, 428, 184, -1, 8],
  [6, 1016, 683, 180, -1, 7],
  [7, 316, 429, 191, 1, 0],
  [8, 151, 607, 190, 1, 1],
];
const throat = [75.26, 75.64, 76.02, 76.4, 76.79, 77.15, 77.52, 77.88, 78.28];
function orbitPosition(info, time) {
  const [i, x, y, h, , j] = info;
  const a = throat[j];
  const q = go(a, a + 2.13, time),
    p = 0.54 * q + 0.46 * q * q,
    depth = (y - 535) / 355;
  const floating = step(70.64, 72.67, time);
  const tremor = [70.94, 71.72, 72.58, 73.66].reduce(
    (value, a) => value + bump(a, a + 0.64, time), 0);
  const shift = 5 * sin(4 * time + i) + floating * (19 * sin(4 * time + i) - 32) - 44 * tremor;
  const angle = atan2((y + shift - h * 0.45 - 290) * 1.29, x - 800);
  const r = hypot(x - 800, (y + shift - h * 0.45 - 290) * 1.29),
    A = angle + p * T * (0.84 + 0.13 * depth);
  const w = r * (1 - p) ** 1.12,
    dy = w * 0.776 * sin(A);
  const yy =
    290 + 74 * step(74.38, 78.89, time) * step(0, 0.17, p) + (dy < 0 ? 185 * Math.tanh(dy / 185) : dy);
  const height = h * (1 - 0.97 * step(0, 1, q)) * (1 + 0.12 * sin(A) * sin(PI * p));
  return { X: 800 + w * cos(A), H: yy, q, p, h: height, i };
}
function spaghettify(info) {
  const { X, H, h, p, q, i } = orbitPosition(info, t),
    d = info[4],
    k = step(0, 0.23, q),
    spinAngle = PI * 2 * (i % 2 ? 1 : -1) * p * (1 + 0.146 * i);
  if (q >= 0.995) return;
  const y = H + h * 0.45;
  if (q < 0.001) {
    const f = step(70.64, 71.38);
    const recoil = impact([70.94, 71.72, 72.58, 73.66]);
    const seal = 1 - step(71.2, 73.16);
    glyph(X, info[2], 0.66 * h, col(i), seal * 0.58, 0.29, d * t * 1.7);
    glow(X, H, h * 0.81, col(i), 0.34);
    pose(i, X, y, h, d, {
      lean: -0.22 * f - 0.15 * recoil,
      nod: -0.21 * f - 0.09 * recoil,
      swing: -0.24 * f + 0.31 * recoil + 0.1 * sin(t * 6 + i),
      arm: 0.16 * f,
      jump: 81 * f,
    });
    return;
  }
  let c = col(i),
    pp = step(0.07, 0.56, p);
  g.save();
  fade(k * (1 - step(0.81, 1, q)));
  for (let j = 0; j < 4; j++) {
    let pts = [];
    for (let l = 0; l <= 15; l++) {
      const z = orbitPosition(info, t - l * 0.021),
        ang = atan2(z.H - 290, z.X - 800),
        r = (j - 1.5) * 12 + sin(0.44 * l + j) * 5;
      pts.push(z.X + cos(ang) * r, z.H + sin(ang) * r);
    }
    g.globalCompositeOperation = "lighter";
    poly(al(c, 0.19 + 0.16 * pp), pts, 6 - j, false);
    poly(al(I, 0.27), pts, 1.35, false);
  }
  back();
  glow(X, H, h * 0.85 + 16, c, 0.52);
  pose(i, X, y, h, d, {
    spin: spinAngle,
    run: k,
    jump: k * 165,
    lean: -0.24 + 0.32 * sin(t * 8 + i),
    swing: 0.65 * sin(t * 9 + i),
    arm: 0.56 * cos(t * 7 + i),
    nod: 0.12 * sin(t * 9 + i),
  });
}
function pull(x, y, f, front = false) {
  if (f < 0.002) return;
  g.save();
  fade(f);
  for (let i = 0; i < (front ? 95 : 331); i++) {
    let j = i + (front ? 379 : 52),
      z = rand(j + 32),
      p = (rand(j + 78) + t * (0.26 + 0.38 * z)) % 1,
      a = j * 2.4 + p * (0.33 + z) * 4.11 + 1.29 * t;
    let r = (front ? 234 : 48) + (1 - p) ** 1.6 * (765 + 538 * z),
      X = x + cos(a) * r,
      H = y + r * sin(a) * 0.73;
    if (H < -150 || H > 1140 || X < -222 || X > 1820) continue;
    const b = sin(p * PI) ** 0.71,
      w = (1.4 + 4.1 * z) * (front ? 2.66 : 1);
    if (j % 7 === 1 || (front && j % 4 === 1)) {
      at(X, H, a + p * 11, w);
      fade(b);
      poly("#171831", [-2, 0.34, -0.35, -1.05, 1, -0.66, 1.33, 0.18, 0.12, 1.1]);
      poly("#654553", [-2, 0.34, -0.35, -1.05, 1, -0.66, 0.32, 0.16]);
      poly("#ffb55f", [-2, 0.34, -0.35, -1.05, 1, -0.66, -0.47, -0.64]);
      back();
    } else {
      let l = (32 + 82 * z) / r,
        dx = (r + 17) * cos(a - l) + x,
        dy = (r + 17) * sin(a - l) * 0.73 + y;
      poly(
        al(j % 2 ? hot : violet, b * (front ? 0.41 : 0.65)),
        [dx, dy, (X + dx) * 0.5 + 4 * cos(a), (H + dy) * 0.5 + 4 * sin(a), X, H],
        w * (front ? 0.18 : 0.39),
        false,
      );
      if (j % 4 === 0) star(X, H, w * 1.22, I, b, t + a);
    }
  }
  back();
}
// One unbroken shot from the nine-channel release to the plunge through the disk.
function singularity() {
  const charge = step(68, 68.79);
  const birth = step(69.21, 69.74);
  const shock = step(69.21, 70.56);
  const fracture = step(70.01, 70.36);
  const pullIn = step(72.32, 74.78);
  const advance = step(74.38, 78.89);
  const plunge = step(79.94, 81.04);
  const x = 800;
  const y = 339 - 49 * shock + 74 * advance + 81 * plunge;
  const radius = 61 * birth + 39 * shock + 56 * pullIn + 47 * advance + 1037 * plunge;
  const tremors = [68.82, 69.22, 70.31, 70.94, 71.72, 72.58, 73.66];
  const quake = birth * (1 - step(72.33, 74.1));
  const roll = quake * (0.013 * sin(7.4 * t) + 0.009 * cos(19 * t));
  camera(800, 450, 1.028 + 0.034 * charge + 0.051 * birth - 0.085 * fracture + 0.033 * quake, roll);
  shake(tremors, 1.21);
  g.translate(quake * (6 * sin(t * 51) + 4 * cos(t * 77)), quake * 9 * sin(t * 44));

  if (fracture > 0) {
    space(g, t, 1.09 + 0.11 * advance, 1, 0, 1 - advance);
    glow(800, 558, 857, fire, 0.82 * quake, 0.76);
    glow(800, 670, 642, hot, 0.66 * quake, 0.29);
    disintegrate(g, sky, t, x, y, step, rand);
  }
  if (fracture < 1) {
    g.save();
    fade(1 - fracture);
    bg(0.84 - 0.74 * charge);
    back();
  }
  const storm = charge * (1 - step(71.45, 73.95));
  if (storm > 0) {
    fill(grad(0, -20, 0, 844, al("#100327", 0.69 * storm), al("#2b143b", 0.18 * storm), "#06173000"),
      -96, -84, 1792, 1100);
    for (let j = 0; j < 3; j++) {
      const X = 161 + j * 639;
      glow(X, 202, 497, C[j], storm * 0.64);
      const flicker = 0.33 + 0.59 * impact(tremors) + 0.12 * cos(26 * t + j);
      lightning(X - 316, -137, x, y, storm * flicker, C[j], j * 71);
    }
    cracks(800, 608, t - 69.24, gold, 927);
    cracks(501, 761, t - 70.29, aqua, 577);
    cracks(1215, 710, t - 70.66, fire, 635);
    for (let j = 0; j < 8; j++) {
      const X = 97 + j * 201;
      const time = t - 69.49 - 0.37 * j;
      debris(X, 425 + 310 * rand(j), time, hot, 1.34, 46);
      if (time > 0 && time < 0.89) {
        glow(X, 518, 194, fire, exp(-time * 4), 2.36);
        spray(X, 603, time, gold, 63, 1.42);
      }
    }
  }
  if (t < 70.64) salvo(arrivals, 68.82, x, y, true);
  for (const [j, time] of [69.22, 70.31, 71.72, 73.66].entries()) {
    const p = go(time, time + 1.13);
    if (!p || p >= 1) continue;
    const r = 76 + 1229 * (1 - (1 - p) ** 2);
    ring(x, y, r, 23 * (1 - p), j % 2 ? hot : aqua, 0.55 * (1 - p), 0.76);
    ring(x, y, r + 28, 3, I, 0.93 * (1 - p), 0.76);
    sparks(x, y, j % 2 ? hot : violet, p, 2.09, 162);
  }
  if (birth > 0) {
    const tilt = -0.32 + 0.16 * advance + 0.31 * plunge + 0.045 * sin(t * 2.1);
    glow(x, y, 442 * birth, fire, 0.31);
    pull(x, y, pullIn);
    for (let j = 0; j < 3; j++) {
      const a = j * T / 3 + t * 2.3;
      const k = 1 - step(74.66, 77.62);
      lightning(x + 4.4 * radius * cos(a), y + 3.1 * radius * sin(a), x, y, k * birth * 0.5, C[j], j * 55);
    }
    accretion(g, t, x, y, radius, tilt);
  }
  if (t >= 70.64) {
    for (const row of [...arrivals].sort((a, b) => a[2] - b[2])) spaghettify(row);
  }
  pull(x, y, step(73.41, 77.53) * 0.82, true);
  frame();
  flash([69.22, 70.31, 71.72, 73.66], "#fff4ca", 0.46);
  const zoom = step(80.51, 81);
  if (zoom > 0) {
    glow(800, 454, 230 + 912 * zoom, aqua, zoom * 0.62);
    speed(I, zoom);
    fill(al("#c7ebff", zoom * zoom));
  }
}

function tunnel() {
  let f = step(81, 81.36),
    e = step(81.96, 82.62),
    t0 = t - 81;
  space(g, t, 1.67 - 0.42 * e, 0.77, 0.85 * e, 1);
  glow(800, 444, 846, ink, 0.9);
  // Travel through the three twisting currents left by the spells.
  for (let j = 0; j < 78; j++) {
    let path = [];
    const a = t0 * 1.92 + j * T / 3 + 0.69 * rand(j);
    const p = (t0 * 0.84 + rand(j + 514)) % 1;
    for (let k = 0; k <= 27; k++) {
      const depth = max(0, p - 0.01 * k);
      const r = 12 + 1655 * depth ** 3;
      const angle = a - 1.24 * depth;
      path.push(800 + cos(angle) * r, 450 + sin(angle) * r * 0.71);
    }
    poly(al(C[j % 3], (1 - e) * (0.19 + 0.48 * rand(j + 93))), path, 1 + 4 * p, false);
  }
  for (let j = 0; j < 682; j++) {
    let p = (rand(j) * 2.8 + t0 * 0.88) % 1,
      a = j * 7.77 + 0.25 * t0,
      r = 31 + 1164 * p ** 3,
      v = 124 * p * p + 33;
    let x = 800 + r * cos(a),
      y = 450 + r * sin(a) * 0.66,
      dx = x + v * cos(a + 0.06),
      dy = y + v * sin(a + 0.06) * 0.66;
    poly(al(j % 3 ? I : violet, sin(PI * p) * 0.69 * (1 - e)), [x, y, dx, dy], 0.61 + 3.75 * p, false);
  }
  for (let [i, , , , d] of arrivals) {
    let a = (i * T) / 9 + t0 * 1.36,
      p = step(80.9 + 0.078 * i, 82.59, t);
    let radius = 391 + 65 * sin(a);
    const X = 800 + radius * cos(a) * (1 - 0.91 * p),
      Y = 450 + radius * sin(a) * 0.72 * (1 - 0.91 * p),
      h = (193 + 38 * sin(a)) * (1 - 0.95 * p);
    glow(X, Y, h, col(i), 0.74);
    pose(i, X, Y + h / 2, h, d, {
      jump: 158,
      spin: 2.6 * t0 + i,
      swing: 0.51 * cos(i + t * 7),
      arm: 0.63 * sin(t * 11 + i),
    });
  }
  let zoom = 1 - step(81.02, 81.7);
  flare(800, 450, 66 + 116 * e, I, 0.46 + 0.49 * e);
  fill(al("#c7ebff", max(zoom * (1 - f), e)));
  vignette();
}

function drifting() {
  const f = step(82.6, 83.37),
    compress = step(83.73, 84.71),
    d = t - 82.6;
  for (let [j, [i, , , , dir]] of arrivals.entries()) {
    let a = (j * T) / 9 + d * 0.45 - 1.13;
    const r = (50 + 465 * f) * (1 - 0.98 * compress),
      X = 800 + r * cos(a),
      Y = 450 + 0.56 * r * sin(a),
      h = (48 + 131 * f + 32 * sin(a)) * (1 - compress * 0.99);
    if (compress < 1) {
      let c = col(i);
      ribbon(
        800,
        450,
        X,
        Y,
        87 * (1 - compress),
        4 + 13 * compress,
        c,
        0.46 + compress * 0.5,
        24 * sin(t * 9 + i),
      );
      glow(X, Y, h * 1.14, c, 0.57);
      pose(i, X, Y + h * 0.5, h, dir, {
        spin: mix(-i, 0, f) + 0.34 * sin(t * 4 + j) + T * compress,
        run: 1,
        jump: 111,
        swing: 0.56 * sin(3 * t + i),
        arm: 0.52 * cos(4 * t + i),
      });
    }
  }
  for (let j = 0; j < 4; j++)
    orbit(
      800,
      450,
      (211 + j * 55) * (1 - compress) + 9,
      C[j % 3],
      f * (1 - compress),
      0.44,
      0.37 * t + PI * j * 0.25,
      2,
    );
  const implode = step(84.37, 84.68);
  // The last trails pinch into a white point before the pressure wave arrives.
  for (let j = 0; j < 97; j++) {
    const a = rand(j + 310) * T;
    const length = (655 + 395 * rand(j)) * (1 - compress);
    const r = length * (1 - rand(j + 89) * compress);
    streak(800 + cos(a) * length, 450 + sin(a) * length, 800 + cos(a) * r, 450 + sin(a) * r,
      al(C[j % 3], sin(compress * PI)), 3 + 2 * rand(j + 13));
  }
  fill(al("#020216", implode * 0.86));
  flare(800, 450, (78 + 102 * compress) * (1 - 0.91 * implode), hot, 0.65 + compress * 0.35);
  fill(al("#c7ebff", 1 - step(82.6, 82.98)));
}
function supernova(age) {
  let k = step(0, 0.66, age),
    tail = exp(-1.48 * age),
    fadeout = 1 - step(0.95, 2.82, age);
  if (fadeout <= 0) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  fade(fadeout);
  const X = 800,
    Y = 450;
  blastCloud(g, age);
  // Each faction leaves a fan of colored ejecta in the expanding remnant.
  for (let j = 0; j < 192; j++) {
    const fraction = rand(j + 212);
    const p = go(0, 1.18 + fraction * 1.61, age);
    const angle = (j % 3) * T / 3 - 1.71 + 1.84 * (rand(j + 112) - 0.5);
    const r = (1 - (1 - p) ** 3) * (373 + fraction * 762);
    const spread = (41 + 121 * rand(j + 4)) * sin(p * PI);
    const dx = cos(angle), dy = sin(angle) * 0.72;
    const color = C[j % 3];
    const tint = (1 - p) * step(0, 0.22, age);
    if (tint < 0.01) continue;
    const x = X + dx * r, y = Y + dy * r;
    poly(al(color, tint), [x, y, x - dx * spread, y - dy * spread], 0.78 + 3 * fraction, false);
    glow(x, y, (9 + 32 * fraction) * tint, color, tint);
  }
  for (let j = 0; j < 115; j++) {
    let a = tau(j) + 0.055 * rand(j + 5),
      f = rand(j + 812),
      r = (130 + f * 493) * (1 + 0.55 * k);
    let length = 12 + 438 * f * tail;
    let s = sin(a),
      c = cos(a),
      v = r * (1 - k);
    poly(al(j % 3 ? hot : I, 0.34 * tail), [
      X + c * v,
      Y + s * v,
      X + c * (r + length),
      Y + s * (r + length),
      X + c * v + 7 * s,
      Y + s * v - 7 * c,
    ]);
  }
  // The ejecta form an expanding, uneven photosphere with different particle speeds.
  for (let j = 0; j < 303; j++) {
    let a = j * 2.4,
      scale = rand(j + 623),
      p = unit(age / (0.51 + 1.98 * scale + 0.54 * rand(j + 20))),
      r = (1 - (1 - p) ** 3) * (238 + 594 * scale + 107 * rand(j + 11)),
      x = X + r * cos(a),
      y = Y + r * sin(a) * 0.82;
    let h = (0.22 + rand(j + 5)) * (19 + 76 * scale) * (1 - p);
    if (p >= 1) continue;
    glow(x, y, h, j % 3 ? fire : violet, 0.77 * (1 - p));
    if (j % 6 === 1) glow(x, y, h * 0.54, gold, 0.52);
  }
  for (let j = 0; j < 4; j++) {
    const p = go(j * 0.035, 1.21 + j * 0.073, age);
    if (p <= 0 || p >= 1) continue;
    let r = 144 + 1181 * (1 - (1 - p) ** 1.56);
    at(X, Y, -0.12, 1, 0.52 + 0.06 * sin(j * 0.42));
    arc(al(j % 3 ? hot : aqua, (1 - p) * 0.88), 0, 0, r, 1.7 + 3 * tail, 0.19 * j, 0.19 * j + PI * 1.7);
    back();
  }
  for (let j = 0; j < 533; j++) {
    let p = go(0, 0.83 + rand(j + 81) * 2.31, age),
      a = j * 4.72,
      w = pow2(1 - p),
      r = (1 - w) * (228 + rand(j + 403) * 1053),
      l = 9 + rand(j + 66) * 119 * w;
    if (p >= 1) continue;
    let x = X + r * cos(a),
      y = Y + r * sin(a) * 0.78;
    poly(
      al(j % 3 ? I : hot, 0.89 * (1 - p)),
      [x - l * cos(a), y - l * sin(a) * 0.78, x, y],
      0.88 + 1.39 * w,
      false,
    );
    if (j % 8 === 0) star(x, y, 13 * (1 - p), L, 0.81, t);
  }
  glow(X, Y, 743 * tail + 98, hot, 0.89);
  glow(X, Y, 1305 * tail + 112, I, tail, 0.061);
  flare(800, 450, 159 * tail + 19, gold);
  back();
  fill(al("#fffae8", 0.74 * exp(-age * 7)));
}
const tau = (i) => (i * T) / 115,
  pow2 = (x) => x * x;
function cosmos() {
  const age = t - 84.7,
    k = step(82.6, 89.9),
    t1 = step(85.98, 86.9);
  space(g, t, 1.17 - 0.165 * k, 1, 1, 0.64 - 0.92 * k);
  if (age < 0) drifting();
  else {
    g.save();
    shake([84.7, 85.05], 0.64);
    supernova(age);
    back();
    // The flash reaches the near limb and then the distant rings.
    glow(215, 713, 312, gold, pulse(age - 0.32, 0.47));
    glow(1299, 256, 256, aqua, pulse(age - 0.52, 0.6));
  }
  if (t1 > 0) {
    at(800, 426, 0, 0.912 + 0.09 * step(85.98, 90));
    fade(t1);
    glow(0, 8, 817, ink, 0.79, 0.42);
    txt("Hãy khám phá cùng", 0, -88, 42, "#fff6e0", 3, "Crown", 3);
    title("THỜI ĐẠI ANH HÙNG...", 0, 12, 87);
    deco(0, 106, 414, gold);
    let x = 428 * (2 * step(86.34, 88.69) - 1);
    flare(x, 106, 23, hot, 0.79);
    back();
  }
  vignette();
}
function finale() {
  if (u < 6) melee();
  else if (u < 7.5) cutin(8, u - 6);
  else if (u < 10.5) holy();
  else if (t < 81) singularity();
  else if (t < 82.6) tunnel();
  else cosmos();
}
const skills = [
  "BÚA PHÁN XÉT",
  "BÃO CÁT SONG ĐAO",
  "TRÚC TRƯỢNG TRẤN SƠN",
  "KIM CÔ CHẤN THIÊN",
  "MƯA TÊN BÃO TỐ",
  "CHƯỞNG HẮC LINH",
  "PHONG HỎA LUÂN",
  "THIÊN HỎA GIÁNG THẾ",
  "THÁNH QUANG CHỮA LÀNH",
];
const colors = [B, gold, jade, R, G, violet, fire, fire, "#91ffe9"];
const factions = ["LIÊN MINH", "THIÊN NHIÊN", "BỘ TỘC"];
function prologue() {
  let k = st(0, 3.5);
  scene(800, 329 + 120 * k, 1.41 - 0.37 * k, 0, 1);
  let p = st(0.18, 0.93),
    e = st(2.87, 3.53);
  glyph(800, 490, 340 + 155 * k, Y, 0.28 * p, 1, t * 0.41);
  for (let j = 0; j < 3; j++) {
    let x = [267, 800, 1333][j],
      y = [476, 194, 476][j],
      q = st(0.03 + j * 0.093, 0.75 + j * 0.08),
      X = mix(800 + (x - 800) * 1.65, x, q * (1 - e)),
      H = mix(-300, y, q) + e * (440 - y);
    glow(X, H, 251, C[j], 0.43);
    gem(X, H + 14 * sin(t * 4 + j), j === 1 ? 53 : 39, C[j], 0.15 * (j - 1));
    orbit(X, H, 108, C[j], 0.8, 0.36, -0.34, 2);
    drift(X, H + 84, 121, 311, C[j], q);
  }
  frame();
  fill(grad(0, 0, 0, 890, "#06183500", "#070f290f", "#030d2c8e"));
  at(800, 471, 0, 1.26 - 0.26 * p + 0.03 * k);
  fade(p * (1 - e));
  glow(0, 0, 665, ink, 1, 0.46);
  txt("T O P   H E R O E S   P R O", 0, -116, 27, "#ffedb5", 2, "Body", 3);
  title("TAM HỆ TRANH BÁ", 0, -5, 97);
  deco(0, 87, 422, Y);
  txt("ĐẠI CHIẾN VƯƠNG THÀNH", 0, 156, 36, "#ffefc8", 5, "Crown", 4);
  back();
  flare(800, 430, 123 * e, Y);
  speed(I, e);
  fill(al(ink, 1 - st(0, 0.26)));
}
function duelIntro(j) {
  let x = 2 * j,
    y = x + 1,
    p = st(0, 0.58),
    q = st(0.13, 0.73),
    f = st(0.26, 0.64) * (1 - st(1.35, 1.8)),
    s = st(1.45, 1.83);
  scene(800, 442 + 37 * p, 1.19 - 0.19 * p + 0.09 * s, 0.032 * (1 - p), 0.79, [0.48, 0.66], 0.32);
  if (j === 2) rain(0.37);
  for (let i of [x, y]) {
    let c = col(i),
      d = i === x ? 1 : -1,
      h = d > 0 ? p : q,
      l = d > 0 ? 0.5 : 0.66;
    let X = 800 - d * (402 + (1 - h) * 522),
      a = sin(PI * h),
      f = dec(l, 0.23);
    glow(X, 587, 553, c, 0.28);
    glyph(X, 727, h * 296, c, h * 0.82, 0.29, t * d);
    hero(i, X, 718, 378, d, {
      lean: 0.24 * a - 0.123 * f + 0.18 * s,
      swing: -0.36 * a + 0.25 * f - 0.3 * s,
      arm: 0.45 * a - 0.17 * f,
      jump: 126 * a,
      run: i === 1 ? 0 : a,
      squat: bn(l, l + 0.29),
      trail: d * 252 * a,
    });
    if (u >= l) {
      sparks(X, 711, c, u - l, 0.72);
      ring(X, 714, 53 + 405 * (1 - f), 5, c, f, 0.32);
    }
  }
  frame();
  at(800, 238 - 40 * (1 - f), 0, 1);
  fade(f);
  fill(
    grad(-790, 0, 790, 0, "#06133300", "#061333dd", "#06102ddc", "#061333dd", "#06133300"),
    -800,
    -107,
    1600,
    184,
  );
  title("VS", 0, -25, 91);
  deco(0, 49, 178, Y);
  for (let [i, dx] of [
    [x, -413],
    [y, 413],
  ]) {
    let c = col(i);
    txt(names[i].toUpperCase(), dx, -36, 49, L, 1, "Crown", 5);
    txt(factions[faction[i]], dx, 27, 26, c, 3, "Body", 3);
  }
  back();
  speed(L, 0.77 * (1 - p + s));
  flash([3.5, 17, 30.5, 44], Y, 0.24);
}
function cutin(i, v) {
  let c = colors[i],
    d = i % 2 ? -1 : 1,
    k = step(0, 0.33, v),
    a = step(0.26, 1.17, v),
    z = step(1.11, 1.55, v),
    x = 800 - d * (387 + 541 * (1 - k) - 54 * a - 171 * z),
    X = 800 + 385 * d;
  scene(800, 451, 1 + 0.055 * a, -0.029 * d * (1 - z), 0.16);
  fill(grad(800 - d * 515, 0, 800 + d * 700, 0, al(ink, 0), al(ink, 0.95)), -200, -200, 2040, 1400);
  if (i === 4 || i === 5) rain(0.47);
  glow(x, 431, 565, c, 0.41);
  glyph(x, 457, 374, c, 0.52, 1, t * 0.91);
  orbit(x, 477, 375, c, 0.8, 0.89, 0.36 * t);
  drift(x, 854, 378, 835, c, 1, 1, 130);
  hero(i, x, 778, (i === 6 ? 462 : 498) + 48 * a, d, {
    swing: [-0.43, -0.56, 0.25, -0.57, -0.26, -0.49, -0.39, -0.79, -0.44][i] * a + 0.39 * z,
    arm: (i === 7 || i === 5 ? 0.48 : -0.31) * a - 0.16 * z,
    nod: -0.12 * a + 0.15 * z,
    jump: 67 * sin(v * 2),
    lean: -0.137 * a + 0.37 * z,
    seal: 0.64,
    power: 0.66,
    reach: i === 4 ? 19 * z : 0,
  });
  if (i === 6 || i === 7) flames(x, 760, 285, 155, 0.9);
  if (i === 5 || i === 8 || i === 7) orbit(x, 513, 319, c, 0.84, 0.29, -0.37, 3);
  sparks(x + 180 * d, 560, c, v - 0.13, 0.78);
  frame();
  at(X + d * 321 * (1 - k), 438, 0, 0.963 + 0.048 * a);
  fade(k * (1 - z));
  glow(0, 0, 615, ink, 0.98, 0.52);
  let tw = skills[i].length;
  txt(names[i].toUpperCase(), 0, -112, 29, col(i), 3, "Body", 3);
  deco(0, -65, 300, c);
  title(skills[i], 0, 10, tw > 19 ? 44 : tw > 15 ? 50 : 58);
  deco(0, 89, 356, c);
  let xx = -326 + 652 * step(0.24, 1.18, v);
  flare(xx, 89, 26, c, 0.74);
  back();
  speed(c, 1 - k + z, d);
}
// Times are in seconds. Each duel uses its own local clock u.
function draw(time) {
  t = time;
  u = t;
  g.save();
  g.scale(W / 1600, W / 1600);
  g.imageSmoothingQuality = "low";
  g.lineCap = "round";
  g.lineJoin = "round";
  fill(ink);
  if (t < 3.5) prologue();
  else if (t < 57.5) {
    let j = Math.floor((t - 3.5) / 13.5);
    u = t - 3.5 - 13.5 * j;
    if (u < 1.8) duelIntro(j);
    else if (u < 3.3) cutin(j * 2 + 1, u - 1.8);
    else if (u >= 7.05 && u < 8.55) cutin(j * 2, u - 7.05);
    else {
      if (j === 0) desert();
      if (j === 1) bamboo();
      if (j === 2) phantom();
      if (j === 3) inferno();
      let tr = st(13.14, 13.5);
      if (tr) {
        speed(L, tr);
        fill(al(ink, 0.73 * tr));
      }
    }
  } else {
    u = t - 57.5;
    finale();
  }
  g.restore();
}

async function main() {
  sky = await loadImage(fileURLToPath(new URL("./arena.png", import.meta.url)));
  cast = await loadcast();
  prepare();
  if (process.argv[2] === "frames") {
    for (let v of process.argv.slice(3)) {
      draw(Number(v));
      fs.writeFileSync("f" + v + ".jpg", V.toBuffer("image/jpeg", 92));
    }
  } else {
    let start = +process.argv[2] || 0,
      n = +process.argv[3] || 5400,
      end = start + n;
    for (let i = start; i < end; i++) {
      draw(i / 60);
      let p = V.data();
      if (!process.stdout.write(p)) await new Promise((r) => process.stdout.once("drain", r));
      if (i % 90 === 0)
        console.error(i, Math.round(process.memoryUsage().rss / 1e6), new Date().toISOString());
    }
  }
}
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
