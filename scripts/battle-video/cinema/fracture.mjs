import { createCanvas } from "@napi-rs/canvas";

// Clip a convex cell to the side of the perpendicular bisector nearest its seed.
function bisect(vertices, site, other) {
  const dx = other.x - site.x;
  const dy = other.y - site.y;
  const signed = ([x, y]) => dx * (2 * x - site.x - other.x) + dy * (2 * y - site.y - other.y);
  const clipped = [];
  let from = vertices.at(-1);
  for (const to of vertices) {
    const a = signed(from), b = signed(to);
    if (a * b < 0) {
      const p = a / (a - b);
      clipped.push([from[0] + p * (to[0] - from[0]), from[1] + p * (to[1] - from[1])]);
    }
    if (b <= 0) clipped.push(to);
    from = to;
  }
  return clipped;
}

function path(g, points) {
  g.beginPath();
  for (const [x, y] of points) g.lineTo(x, y);
  g.closePath();
}

// Project the actual wall and paving onto the tops of the falling slabs.
// Store cropped faces so the full arena only needs to be sampled once.
function cutArena(arena, random) {
  const sites = [];
  for (let i = 0; i < 144; i++) {
    const x = (i % 16 + 0.05 + random(i) * 0.9) * 110 - 80;
    const y = (Math.floor(i / 16) + 0.04 + random(i + 161) * 0.92) * 110 - 48;
    sites.push({ x, y });
  }
  const slabs = sites.map((site, i) => {
    const {x, y} = site;
    let points = [[-85,-49], [1685,-49], [1685,947], [-85,947]];
    for (const other of sites) {
      if (site !== other) points = bisect(points, site, other);
    }
    const left = Math.floor(Math.min(...points.map(([a]) => a))) - 2;
    const top = Math.floor(Math.min(...points.map(([, b]) => b))) - 2;
    const w = Math.ceil(Math.max(...points.map(([a]) => a))) - left + 2;
    const h = Math.ceil(Math.max(...points.map(([, b]) => b))) - top + 2;
    const image = createCanvas(w, h);
    const ctx = image.getContext("2d");
    ctx.translate(-left, -top);
    path(ctx, points);
    ctx.clip();
    ctx.drawImage(arena, -85, -49, 1770, 996);
    const light = ctx.createLinearGradient(x, top, x, top + h);
    light.addColorStop(0, "#e6a8ff33");
    light.addColorStop(1, "#04072491");
    ctx.fillStyle = light;
    ctx.fillRect(left, top, w, h);
    const duration = 1.48 + random(8 * i) * 1.73;
    const delay = Math.hypot(x - 800, y - 614) / 920 + 0.53 * random(i + 327);
    return {
      x, y, image, left: left - x, top: top - y, duration, delay,
      points: points.map(([a,b]) => [a - x, b - y]),
      spin: (random(i + 305) - 0.5) * 10,
      depth: 10 + 38 * random(i + 69),
      launch: random(i + 850),
    };
  });
  return slabs.sort((a, b) => a.y - b.y);
}

let slabs;
export function disintegrate(g, arena, time, cx, cy, step, random) {
  if (!slabs) slabs = cutArena(arena, random);
  for (const slab of slabs) {
    const {x, y, launch, depth, delay, duration, spin, points} = slab;
    const age = time - 70.14 - delay;
    const rupture = step(0, 1.13, age);
    const fall = step(0.24, 1.61, age);
    const pull = step(1.61 + 0.69 * launch, 1.61 + 0.69 * launch + duration, age);
    if (pull >= 1) continue;
    const dx = (x - cx) * (1 + 0.16 * rupture);
    const dy = y - cy - 152 * launch * rupture + (79 + depth * 4) * fall;
    const angle = pull * (3.92 + launch * 2.47);
    const scale = (1 - pull) ** 1.2;
    const X = cx + (dx * Math.cos(angle) - 1.24 * dy * Math.sin(angle)) * scale;
    const Y = cy + (dy * Math.cos(angle) + 0.81 * dx * Math.sin(angle)) * scale;
    const tip = (1.02 + launch) * rupture + spin * pull;
    const thickness = Math.abs(Math.sin(tip)) * depth;
    g.save();
    g.translate(X, Y);
    g.rotate(spin * (0.12 * rupture + pull));
    g.scale(scale, scale);
    if (thickness > 0.5) {
      for (let j = 0; j < points.length; j++) {
        const [x1, y1] = points[j];
        const [x2, y2] = points[(j + 1) % points.length];
        const h1 = y1 * Math.cos(tip), h2 = y2 * Math.cos(tip);
        path(g, [[x1,h1], [x2,h2], [x2,h2 + thickness], [x1,h1 + thickness]]);
        g.fillStyle = ["#382f50", "#191933", "#0f1026", "#52425d"][j % 4];
        g.fill();
      }
    }
    g.scale(1, Math.cos(tip));
    g.drawImage(slab.image, slab.left, slab.top);
    path(g, points);
    g.globalAlpha *= step(-0.24, 0.18, age);
    g.strokeStyle = "#ffa46b";
    g.lineWidth = 1.3 + 1.8 * rupture;
    g.stroke();
    g.restore();
  }
}

// Give both sides of a plate boundary the same rocky profile, even when
// traced in opposite directions. The outer arc follows the limb of the globe.
function faultLine(vertices) {
  const line = [];
  for (let j = 0; j < vertices.length; j++) {
    const [x, y] = vertices[j];
    const [u, v] = vertices[(j + 1) % vertices.length];
    const length = Math.hypot(u - x, v - y);
    const n = Math.ceil(length / 5);
    for (let i = 0; i < n; i++) {
      const a = x + (u - x) * i / n, b = y + (v - y) * i / n;
      const k = Math.min(1, length / 31) * Math.sin(Math.PI * i / n);
      line.push([a + k * (4 * Math.sin(0.43 * b) + 2 * Math.cos(2 * a)),
        b + k * (4 * Math.cos(0.3 * a) + Math.sin(2.3 * b))]);
    }
  }
  return line;
}

function cutGlobe(image, diameter, rand, seed) {
  // Work in local coordinates with a radius of 200 for both planets.
  const disk = Array.from({ length: 128 }, (_, j) =>
    [200 * Math.cos(j * Math.PI / 64), 200 * Math.sin(j * Math.PI / 64)]);
  const sites = Array.from({ length: 43 }, (_, j) => {
    const angle = j * 2.39996 + 0.43 * rand(j + seed);
    const r = Math.sqrt((j + 0.12) / 43) * 200;
    return { x: Math.cos(angle) * r, y: Math.sin(angle) * r };
  });
  return sites.map((site, j) => {
    let polygon = disk;
    for (const other of sites) if (other !== site) polygon = bisect(polygon, site, other);
    const points = faultLine(polygon).map(([a, b]) => [a - site.x, b - site.y]);
    const piece = createCanvas(352, 352);
    const ctx = piece.getContext("2d");
    ctx.translate(176, 176);
    ctx.scale(2, 2);
    path(ctx, points);
    ctx.clip();
    ctx.drawImage(image, -diameter / 2 - site.x, -diameter / 2 - site.y, diameter, diameter);
    for (const [width, color] of [[31,"#ff502924"], [13,"#ff692f80"], [5,"#ffac40eb"], [2,"#fffccc"]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    return { ...site, piece, points, mass: rand(seed + j * 67), spin: rand(seed + j * 31) - 0.5 };
  });
}

const globes = new WeakMap();
export function breakWorld(g, image, giant, age, pull, smooth, rand) {
  const diameter = giant ? 428 : 474;
  const fade = smooth(0.17, 0.96, age);
  if (fade < 1) {
    g.save();
    g.globalAlpha *= 1 - fade;
    g.drawImage(image, -diameter / 2, -diameter / 2, diameter, diameter);
    g.restore();
  }
  if (age <= 0 || pull >= 1) return;
  if (!globes.has(image)) globes.set(image, cutGlobe(image, diameter, rand, giant ? 821 : 42));
  const heat = smooth(0.14, 1.23, age) * (1 - smooth(1.33, 2.97, age));
  if (heat > 0) {
    const core = g.createRadialGradient(0, 0, 4, 0, 0, 234);
    core.addColorStop(0, "#fffce5");
    core.addColorStop(0.26, "#ff973f");
    core.addColorStop(0.69, "#f23e17a8");
    core.addColorStop(1, "#ff5a2100");
    g.save();
    g.globalAlpha *= heat;
    g.fillStyle = core;
    g.fillRect(-234, -234, 468, 468);
    g.restore();
  }
  for (const slab of globes.get(image)) {
    const {x, y, mass, spin, points, piece} = slab;
    const delay = (giant ? 200 + x : 200 - x) / 736 + mass * 0.11;
    const flame = smooth(delay, delay + 0.25, age);
    if (!flame) continue;
    const shear = smooth(0.39 + delay, 2.62 + delay, age);
    const r = 1 + shear * (0.56 + 1.31 * mass);
    const angle = spin * (shear + pull * 1.5);
    const depth = Math.cos(angle * 3);
    const thickness = 27 * Math.abs(Math.sin(angle * 3));
    g.save();
    g.globalAlpha *= flame * (1 - smooth(2.4 + mass * 0.66, 4.12, age));
    g.translate(x * r + 62 * shear * spin, y * r + shear * 52 * Math.sin(31 * spin));
    g.rotate(angle * 3.3);
    g.scale(1 - shear * 0.32, 1 - shear * 0.32);
    if (thickness > 0.5) {
      g.save();
      g.translate(0, thickness);
      g.scale(1, depth);
      path(g, points);
      g.fillStyle = "#310e1d";
      g.fill();
      g.lineWidth = 2.4;
      g.strokeStyle = "#f64a24";
      g.stroke();
      g.restore();
    }
    g.scale(1, depth);
    g.drawImage(piece, -88, -88, 176, 176);
    g.restore();
  }
  // Fine ejecta outrun the larger fragments.
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 170; i++) {
    const p = smooth(rand(i) * 0.93, 2 + rand(i + 89) * 2, age);
    if (!p || p === 1) continue;
    const theta = 2.39996 * i + 1.2 * pull;
    const r = (32 + rand(i + 837) * 165) + p * (119 + 469 * rand(i + 315));
    const ux = Math.cos(theta), uy = Math.sin(theta);
    const tail = 3 + 21 * Math.sin(Math.PI * p);
    g.beginPath();
    g.moveTo(r * ux, r * uy);
    g.lineTo((r - tail) * ux, (r - tail) * uy);
    g.strokeStyle = i % 3 ? "#ff8528ad" : "#ffedaaca";
    g.lineWidth = 3 * Math.sin(Math.PI * p);
    g.stroke();
  }
  g.restore();
}
