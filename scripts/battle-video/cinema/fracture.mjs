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
