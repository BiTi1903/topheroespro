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
function beam(x, y, x2, y2, c, p, w) {
  if (p <= 0.005) return;
  let dx = x2 - x,
    dy = y2 - y;
  at(x, y, atan2(dy, dx));
  let r = hypot(dx, dy) * p;
  g.globalCompositeOperation = "lighter";
  for (let i = 4; i > 0; i--) {
    let z = w * i * 0.36;
    poly(i === 1 ? L : al(c, i == 2 ? 0.86 : 0.26), [0, -z * 0.52, r, -z, r, z, 0, z * 0.52]);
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
    g.drawImage(sprite, -x, -y);
    back();
  }
  at(0, bodyY, tilt);
  g.translate(-center, -hips);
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
  g.drawImage(ch.im, 0, 0);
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
function scene(x, y, z, angle, brightness, m = [], force = 0.78) {
  camera(x, y, z, angle);
  shake(
    m.map((a) => t - u + a),
    force,
  );
  bg(brightness, (800 - x) * 0.09);
  fill(grad(0, 490, 0, 922, "#04072c00", "#050c2a5c"), -150, 475, 1920, 600);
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
function desert() {
  if (u < 7.05) {
    let M = [4.24, 4.79, 5.36, 6.19],
      f = local(M),
      d = st(3.76, 4.25),
      a = st(4.48, 4.89),
      b = st(5.02, 5.41),
      e = st(5.97, 6.21),
      q = st(6.25, 6.8);
    let x = 486 - 49 * d - 69 * a - 34 * b - 124 * e,
      z = 1162 - 330 * d - 94 * a + 82 * b - 222 * e + 282 * q,
      h = bn(4.4, 5.35),
      roll = bn(5.29, 6.2);
    scene(
      825 - 208 * d - 15 * b + 94 * q,
      487 - 71 * roll,
      1.07 + 0.19 * d - 0.12 * b + 0.1 * a - 0.24 * q,
      -0.044 + 0.097 * a - 0.054 * e,
      0.73 - 0.32 * roll,
      M,
    );
    vortex(z, 728, 253, st(3.3, 4) * (1 - q) * 0.92);
    hero(1, z, 716, 325, -1, {
      jump: h * 185 + roll * 232,
      lean: 0.31 * d - 0.31 * a + 0.29 * e,
      swing: -0.68 * h + 0.57 * f - 0.4 * roll,
      arm: 0.48 * roll - 0.45 * f,
      spin: -T * st(4.47, 5.29),
      trail: -252 * (bn(3.8, 4.29) + bn(5.9, 6.25)) + 146 * bn(6.3, 6.8),
      power: h + 0.43,
    });
    hero(0, x, 726, 328, 1, {
      lean: 0.1 - 0.42 * f - 0.11 * e,
      jump: 116 * bn(5.36, 5.91) + 125 * bn(6.14, 6.64),
      hit: f,
      swing: -0.39 + 0.61 * f,
      arm: -0.32 * d + 0.43 * f,
      squat: f * 0.66,
      run: bn(4.24, 4.7),
      nod: 0.22 * f,
    });
    for (let [j, l] of M.entries()) {
      let pos = [650, 593, 556, 433][j],
        y = [551, 482, 624, 670][j];
      arcSlash(
        pos + 110,
        y,
        288,
        j === 3 ? fire : gold,
        j % 2 ? 2.56 : 3.32,
        go(l - 0.26, l + 0.31, u),
        j % 2 ? 0.93 : 0.67,
      );
      hitFX(pos, y, u - l, gold, j === 3 ? 1.2 : 0.92, j === 3);
    }
    stun(x, 351 - 18 * cos(t * 9), st(6.28, 6.56));
    speed(gold, 0.73 * (bn(3.79, 4.26) + roll), -1);
    frame();
    return;
  }
  let M = [9.32, 10.25, 11.42, 11.79],
    d = st(8.7, 9.32),
    a = st(9.5, 10.25),
    b = st(10.51, 11.4),
    e = st(11.46, 12.69),
    f = local(M),
    jump = bn(10.52, 11.42) ** 0.77;
  let x = 302 + 341 * d + 79 * a + 82 * b - 136 * e,
    z = 1092 - 96 * d + 81 * a + 349 * e;
  scene(
    771 + 105 * a + 81 * b - 122 * e,
    497 - jump * 146,
    1.04 + 0.19 * d - 0.11 * b - 0.104 * e,
    0.035 * sin(t * 4),
    0.54 + 0.23 * e,
    M,
  );
  let shield = st(8.54, 8.93) * (1 - st(9.44, 10.21));
  cracks(963, 708, u - 11.42, aqua, 619);
  glyph(940, 708, 382, Y, b * (1 - e), 0.28);
  hero(1, z, 710, 299, -1, {
    jump: bc(10.25, 10.97) * 160 + bc(11.46, 12.57) * 260,
    lean: -f * 0.4 - 0.28 * bn(11.52, 12.59),
    hit: f,
    arm: 0.23 + 0.46 * f,
    swing: -0.33 + 0.52 * f,
    trail: 266 * bn(11.46, 12.69),
  });
  hero(0, x, 721, 332, 1, {
    jump: jump * 302 + 74 * bn(8.74, 9.31),
    run: bn(8.65, 9.33),
    lean: 0.24 * d - 0.29 * jump + 0.19 * f - 0.18 * e,
    swing: -0.39 * jump - 0.32 * d + 0.55 * f + 0.29 * b,
    arm: -0.18 + 0.41 * jump - 0.42 * shield,
    squat: bn(11.38, 11.87),
    power: 0.65,
    trail: 264 * bn(8.7, 9.38),
  });
  dome(x, 558, 241, B, 0.75 * shield);
  orbit(x, 574, 247, B, shield, 0.42, -0.43);
  for (let [j, l] of M.entries()) {
    if (j === 1 || j === 2) arcSlash(836, 503, 324, B, j === 1 ? -0.46 : 0.65, go(l - 0.33, l + 0.28, u));
    hitFX(
      [837, 929, 960, 1127][j],
      [558, 469, 702, 590][j],
      u - l,
      j === 2 ? gold : aqua,
      j >= 2 ? 1.37 : 1,
      j === 2,
    );
  }
  let charge = st(10.38, 11.13) * (1 - st(11.42, 11.98));
  glyph(951, 109, 220, gold, charge, 0.31, t * 3);
  drift(924, 672, 195, 636, gold, charge, -1);
  let power = dec(11.42, 0.22);
  if (u > 11.22) {
    let h = 728 * st(11.22, 11.42);
    for (let j = -2; j <= 2; j++)
      ribbon(963 + j * 41, -90, 961 + j * 11, h, j * 12, (j === 0 ? 62 : 17) * charge, j % 2 ? Y : I, charge);
    lightning(945, -52, 961, 711, power, B);
    lightning(734, -87, 951, 717, power, aqua, 7);
  }
  dome(x, 555, 229, B, st(11.98, 12.37) * 0.71);
  ring(964, 706, 31 + 777 * st(11.42, 12.22), 15, I, power);
  speed(I, 0.69 * jump);
  frame();
}
function bc(a, b) {
  return bn(a, b) ** 0.8;
}
function bamboo() {
  if (u < 7.05) {
    let M = [4.48, 4.87, 5.22, 6.25],
      f = local(M),
      charge = st(3.29, 3.91),
      finish = st(5.79, 6.26),
      out = st(6.29, 7);
    let x = 469 - 166 * st(4.42, 5.4) - 59 * finish,
      z = 1187 - 265 * charge + 149 * st(5.01, 5.78) - 404 * finish + 212 * out;
    scene(
      750 - 139 * finish - 20 * charge,
      490 - 61 * bn(5.35, 6.26),
      1.06 + 0.09 * charge + 0.11 * finish - 0.21 * out,
      0.031 - 0.074 * charge + 0.08 * finish,
      0.69,
      M,
    );
    for (let [j, l] of M.entries()) {
      let v = u - l,
        xx = [643, 531, 461, 425][j];
      cracks(xx, 720, v, R, j === 3 ? 618 : 285);
      if (j === 3) continue;
      let k = step(-0.59, -0.04, v),
        jump = sin(k * PI),
        alpha = step(-0.67, -0.38, v) * (1 - step(0.02, 0.36, v)),
        X = 1248 - (1250 - xx) * k;
      if (alpha > 0) {
        g.save();
        fade(alpha * 0.69);
        hero(3, X, 704, 274, -1, {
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
      jump: 293 * h + 81 * bn(3.35, 4.2),
      lean: -0.22 * h + 0.41 * dec(6.25, 0.31),
      swing: -1.07 * h + 0.26 * f,
      arm: 0.43 * h,
      seal: charge - finish,
      run: bn(3.3, 4.01),
      trail: -272 * bn(5.8, 6.32),
    });
    hero(2, x, 731, 309, 1, {
      lean: 0.13 - f * 0.32,
      jump: 176 * bc(6.22, 6.8) + 55 * bn(4.46, 4.85) + 72 * bn(4.87, 5.32),
      swing: -0.19 + 0.47 * f,
      arm: 0.22 * f,
      squat: f * 0.62,
      hit: f,
    });
    for (let [j, l] of M.entries()) {
      let xx = [643, 531, 461, 425][j];
      arcSlash(xx + 112, 550, j === 3 ? 334 : 221, R, 3.34, go(l - 0.32, l + 0.21, u), 1.04);
      hitFX(xx, 714, u - l, j === 3 ? fire : R, j === 3 ? 1.54 : 0.82, true);
    }
    stun(x, 370, st(6.48, 6.89));
    frame();
    return;
  }
  let M = [9.21, 9.67, 10.19, 10.83, 11.73, 12.03],
    f = local(M),
    a = st(8.64, 9.24),
    b = st(9.34, 10.18),
    jump = bc(10.16, 11.49),
    d = st(10.8, 11.74),
    out = st(11.76, 12.62);
  let x = 314 + 446 * a + 123 * b + 113 * jump - 239 * out,
    z = 1118 + 148 * b - 91 * d + 205 * out;
  scene(
    784 + 206 * b - 152 * out,
    496 - 166 * jump,
    1.08 + 0.137 * a - 0.16 * jump - 0.18 * out,
    -0.034 + 0.07 * b - 0.06 * d,
    0.69,
    M,
    0.68,
  );
  glyph(937, 691, 419, G, 0.65 * st(10.54, 11.42) * (1 - out), 0.29);
  hero(3, z, 714, 301, -1, {
    swing: -0.31 - 0.48 * f,
    arm: -0.24 + 0.4 * f,
    hit: f,
    lean: -0.32 * f - 0.155 * b,
    jump: jump * 286 + 166 * bn(11.73, 12.52),
    trail: 133 * jump,
  });
  hero(2, x, 730, 319, 1, {
    swing: -0.53 * f + 0.49 * jump,
    arm: -0.28 + 0.6 * f,
    run: bn(8.57, 9.25),
    spin: T * st(10.23, 10.93),
    jump: jump * 326 + 73 * bn(9.33, 9.77),
    lean: 0.27 - 0.36 * jump + 0.086 * f - 0.25 * out,
    trail: 277 * bn(8.57, 9.25) - 227 * bn(11.83, 12.68),
    power: 0.72,
    squat: bn(11.47, 11.89),
  });
  orbit(x, 569 - jump * 314, 253, G, 0.88 * (1 - out), 0.33, 0.47 * sin(t * 6));
  for (let [j, l] of M.entries()) {
    let X = [956, 979, 1106, 1187, 1094, 1262][j],
      H = [559, 605, 489, 280, 643, 598][j],
      p = go(l - 0.28, l + 0.35, u);
    arcSlash(X - 136, H, j === 4 ? 393 : 266, j % 2 ? mint : G, j % 2 ? 0.54 : -0.44, p, 0.7);
    if (j === 4 || j === 2) leaves(X, H, u - l, jade, 1.3, 82);
    hitFX(X, H, u - l, j % 2 ? G : mint, j === 4 ? 1.32 : 0.75, j === 4);
  }
  stun(z, 346, st(12.01, 12.55));
  speed(G, jump * 0.44, 1);
  frame();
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
    hitFX(X, Y, u - m, G, 0.52);
    leaves(X, Y, u - m, jade, 0.68, 14);
  }
  let p = go(11.88, 12.28, u);
  lightning(1173, -74, z - 56, 658, dec(12.28, 0.2), aqua);
  if (p > 0) {
    let X = mix(212, 1220, p),
      H = mix(-42, 567, p);
    ribbon(X - 732, H - 443, X, H, -36, 32, G, 1 - st(12.24, 12.52));
    arrow(212, -42, 1220, 567, p, aqua, 2.35);
  }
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
      if (p > 0 && p < 1)
        rock(mix(X + 328, X, p * p), mix(-117, H, p * p), j === 5 ? 92 : 33 + 22 * rand(j), 1.96, j);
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
function allNine(mode) {
  for (let [i, x, y, h, d] of [...formation].sort((a, b) => a[2] - b[2])) {
    let on = mode === 0,
      k = on ? st(0.03 * i, 0.74 + 0.032 * i) : 1,
      a = on ? bn(0.03 * i, 0.74 + 0.032 * i) : 0;
    let j = (i * 7) % 9,
      v = on ? u - 1.95 - 0.354 * j : -7,
      r = on ? bump(0, 1.29, v) : 0,
      b = on ? bump(0, 0.84, v) : 0,
      l = on ? pulse(u - [2.64, 2.98, 3.32, 3.7, 4.08, 4.42, 4.77, 5.12, 5.48][((i + 8) * 7) % 9], 0.17) : 0;
    let dx = (x - 800) * 0.95 * (1 - k) + r * (800 - x) * 0.43,
      dy = (y - 549) * 1.48 * (1 - k) + (578 - y) * r * 0.45;
    let e = mode === 1 ? st(10.45, 12.58) : 0,
      slam = mode === 1 ? bn(13.57, 14.4) : 0;
    let X = x + dx + d * 32 * e,
      H = y + dy + e * 14;
    hero(i, X, H, h, d, {
      jump: a * 131 + 87 * b + e * (26 + 25 * sin(t * 4 + i)) + 61 * slam,
      run: a + r,
      lean: 0.19 * r + 0.14 * a + 0.36 * l - 0.17 * e + 0.36 * slam,
      swing: -0.53 * b + 0.4 * l - 0.39 * e + 0.49 * slam,
      arm: 0.25 * b - 0.21 * l + 0.16 * e,
      hit: l,
      trail: -dx * 1.4 * a - 155 * d * slam,
      seal: 0.65 + 0.29 * e,
      power: 0.32 + 0.45 * e,
    });
    if (a) ring(x, y, 192 * k, 6, col(i), a);
  }
}
function melee() {
  let m = [2.64, 2.98, 3.32, 3.7, 4.08, 4.42, 4.77, 5.12, 5.48],
    k = st(0.11, 1.17),
    b = st(1.34, 3.41),
    p = st(3.42, 5.99);
  scene(
    800 + 41 * sin(u * 2) * b,
    488 - 58 * k + 96 * b,
    1.31 - 0.3 * k + 0.067 * b + 0.018 * sin(u * 5) * p,
    0.025 * sin(3 * u),
    0.74,
    m,
    0.4,
  );
  glyph(800, 581, 326, Y, 0.51, 0.35);
  allNine(0);
  for (let [j, a] of m.entries()) {
    let i = (4 * j) % 9,
      c = colors[i],
      src = formation[i],
      dest = formation[(i + 1) % 9],
      X = dest[1] * 0.81 + 800 * 0.19,
      H = dest[2] - 92,
      A = src[1],
      D = src[2] - 99,
      f = go(a - 0.56, a, u);
    if (f && f < 1) {
      let xx = mix(A, X, f),
        hh = mix(D, H, f) - 137 * sin(f * PI);
      if (i === 7 || i === 6) rock(xx, hh, 27, atan2(H - D - 137 * PI * cos(f * PI), X - A), i);
      else if (i === 4) for (let j = -2; j < 3; j++) arrow(A, D, X + j * 35, H + j * 16, f, G);
      else {
        ribbon(A, D, xx, hh, (X > A ? -1 : 1) * 87, 22, c, sin(f * PI) ** 0.48, 32);
        flare(xx, hh, 19, c);
      }
    }
    if ([0, 1, 2, 3].includes(i)) arcSlash(X, H, 154, c, j, go(a - 0.34, a + 0.21, u));
    hitFX(X, H, u - a, c, 0.78);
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
function convergence() {
  let m = [11.31, 11.79, 12.27, 13.69],
    k = st(10.53, 12.31),
    p = st(12.33, 13.69),
    e = st(13.73, 14.54);
  scene(800, 454 + 17 * p, 1.012 + 0.024 * p - 0.028 * e, 0.022 * cos(t * 4), 0.48 - 0.26 * p, m, 0.74);
  glyph(800, 574, 302, hot, 0.68, 0.43, t * 1.25);
  allNine(1);
  let X = 799 + 16 * sin(t * 11) * p,
    H = 568 + 17 * cos(t * 12) * p;
  for (let [j, [x, y]] of [
    [553, 682],
    [789, 402],
    [1060, 683],
  ].entries()) {
    let v = u - m[j],
      c = C[j],
      f = step(-0.39, 0, v),
      a = step(-0.79, -0.41, v);
    glow(x, y, 134, c, (1 - e) * a * 0.85);
    if (a > 0 && a < 1) orbit(x, y, 66, c, a, 0.9, t);
    if (f > 0) {
      beam(x, y, X, H, c, f, (12 + 12 * p + 4 * cos(25 * t)) * (1 - e));
      for (let i = -1; i <= 1; i += 2)
        ribbon(x, y, X, H, i * (42 + 31 * sin(t * 9 + j)), 9, c, f * (1 - e), 23 * sin(t * 9 + i));
      hitFX(X, H, v, c, 0.63);
      if (v > 0) bolt(x, y, X, H, c, 0.37 * (1 - e), j * 312);
    }
  }
  for (let j = 0; j < 3; j++) {
    let a = t * 4.8 + (T * j) / 3,
      c = C[j];
    orbit(X, H, 112 + 56 * p + j * 41, c, 0.76 * k * (1 - e), 0.32, a * 0.23 + j, 2);
    gem(X + 121 * k * cos(a), H + 121 * k * sin(a), 20 * k * (1 - e), c, a);
  }
  flare(X, H, 38 * k + 42 * p, hot);
  speed(I, p * 0.75);
  hitFX(X, H, u - 13.69, Y, 2.3, true);
  if (e) {
    ring(X, H, 41 + 1216 * e, 22 * (1 - e) + 1, L, 1 - e, 0.72);
    glow(X, H, 310 + 1327 * e, hot, e * 0.84);
  }
  frame();
  fill(al("#fff4d9", st(14.03, 14.5)));
}
function epilogue() {
  let v = st(14.5, 17.5);
  scene(800, 446, 1.085 - 0.071 * v, 0, 0.67);
  for (let j = 0; j < 3; j++) {
    let X = 320 + 480 * j,
      c = C[j];
    glow(X, 586, 334, c, 0.28);
    glyph(X, 739, 255, c, 0.78, 0.34, t * 0.52);
    for (let [n, i] of [
      [8, 7, 0],
      [4, 6, 2],
      [5, 3, 1],
    ][j].entries()) {
      let h = n === 2 ? 226 : 191,
        dx = [-124, 117, 0][n];
      hero(i, X + dx, 717 + (n === 2 ? 74 : -55), h, j === 2 ? -1 : 1, {
        swing: -0.18,
        lean: 0.055 * sin(3 * t + i),
        power: 0.31,
      });
    }
    txt(factions[j], X, 368, 32, L, 2, "Body", 4);
    deco(X, 404, 155, c);
  }
  frame();
  glow(800, 175, 661, ink, 0.98, 0.43);
  title("HỆ NÀO MẠNH NHẤT?", 800, 181, 89);
  deco(800, 255, 420, Y);
  txt("T O P   H E R O E S   P R O", 800, 70, 24, "#fff1c0", 1, "Body", 3);
  fill(al("#fff4d9", 1 - st(14.5, 14.88)));
  fill(al("#03071c", st(17.13, 17.51)));
}
function finale() {
  if (u < 6) melee();
  else if (u < 7.5) cutin(8, u - 6);
  else if (u < 10.5) holy();
  else if (u < 14.5) convergence();
  else epilogue();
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
      n = +process.argv[3] || 4500,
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
