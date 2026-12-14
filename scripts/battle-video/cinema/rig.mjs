import { createCanvas } from "@napi-rs/canvas";
import { bones } from "./bones.mjs";

const { sin, cos, sqrt, min, max, floor, ceil, abs } = Math;
function smooth(value) {
  const v = min(1, max(0, value));
  return v * v * (3 - 2 * v);
}

// The painted regions are bone weights, never cutouts. Vertices on both
// sides of a joint share the same skin and the same texture coordinates.
function jointMap(width, height, parts) {
  const ctx = createCanvas(width, height).getContext("2d");
  for (const [i, [, , , points]] of parts.entries()) {
    ctx.beginPath();
    for (let j = 0; j < points.length; j += 2) ctx.lineTo(points[j], points[j + 1]);
    ctx.fillStyle = `rgb(${32 * (i + 1)},0,0)`;
    ctx.fill();
  }
  const data = ctx.getImageData(0, 0, width, height).data;
  return (x, y) => {
    const weights = new Float32Array(parts.length + 1);
    let total = 0;
    for (let dx = -24; dx <= 24; dx += 4) {
      for (let dy = -24; dy <= 24; dy += 4) {
        const u = min(width - 1, max(0, x + dx));
        const v = min(height - 1, max(0, y + dy));
        const index = Math.round(data[4 * (u + v * width)] / 32);
        const influence = Math.exp(-(dx * dx + dy * dy) / 238);
        weights[index] += influence;
        total += influence;
      }
    }
    for (let j = 0; j < weights.length; j++) weights[j] /= total;
    return weights;
  };
}

// Approximate the distance to the silhouette in both directions. The resulting
// rounded cross sections give the forehead, chest and limbs separate volumes.
function relief(texture, w, h) {
  const distance = new Float32Array(w * h);
  for (let i = 0; i < distance.length; i++) {
    if (texture[4 * i + 3] < 50) continue;
    distance[i] = 1 + min(distance[i - 1] || 0, distance[i - w] || 0);
  }
  for (let i = distance.length - 1; i >= 0; i--) {
    distance[i] = min(distance[i], 1 + min(distance[i + 1] || 0, distance[i + w] || 0));
  }
  return distance;
}

// Rigid objects share the transform of the hand. Interpolate at the
// wrist or sleeve only, leaving the distal outlines straight under yaw.
function bindProp(id, x, y, skin) {
  let amount = 0, joint = 1;
  if (id === 0) {
    if (x < 150) {
      joint = 2;
      amount = smooth((137 - x) / 38);
    } else {
      const grip = smooth((x - 277) / 36);
      const head = smooth((x - 278) / 17) * smooth((176 - y) / 36);
      const base = smooth((x - 272) / 15) * smooth((y - 236) / 28);
      amount = max(grip, head, base);
    }
  } else if (id === 1) {
    if (x > 276) amount = smooth((x - 254) / 29) * smooth((y - 173) / 47);
    else {
      joint = 2;
      amount = smooth((y - min(248, 127 + x * 0.6)) / 24) * smooth((286 - x) / 16);
    }
  } else if (id === 3 || id === 6) {
    amount = smooth((x - 254) / 39) * smooth((y - 179) / 47);
  } else if (id === 4) {
    amount = smooth((x - 224) / 37);
  } else if (id === 8) {
    amount = smooth((x - 272) / 29);
  }
  for (let j = 0; j < skin.length; j++) skin[j] *= 1 - amount;
  skin[joint] += amount;
  return amount;
}

export function buildRig(hero, id, center, ground) {
  const { w, h, im } = hero;
  const texture = im.getContext("2d").getImageData(0, 0, w, h).data;
  const joints = bones[id];
  const weights = jointMap(w, h, joints);
  const distance = relief(texture, w, h);
  const vertices = [], faces = [];
  const spacing = 6;
  const cols = ceil((w - 1) / spacing) + 1;
  const rows = ceil((h - 1) / spacing) + 1;
  const head = joints.find(([name]) => name === "face");
  const neck = head[2];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const u = min(col * spacing, w - 1), v = min(row * spacing, h - 1);
      const skin = weights(u, v);
      const dome = max(0, 1 - ((u - head[1]) / (neck * 0.81)) ** 2 - ((v - neck * 0.58) / (neck * 0.68)) ** 2);
      const depth = distance[v * w + u];
      const rigid = bindProp(id, u, v, skin);
      const z = 0.075 * h + (1 - rigid) * (0.31 * depth + 0.085 * h * dome);
      const index = vertices.length;
      vertices.push({ u, v, z, skin, x: 0, y: 0, depth: 0 });
      if (!col || !row) continue;
      let solid = false;
      for (let y = vertices[index - cols].v; y <= v && !solid; y++)
        for (let x = vertices[index - 1].u; x <= u; x++)
          if (texture[4 * (y * w + x) + 3]) {
            solid = true;
            break;
          }
      if (solid) {
        faces.push(index - cols - 1, index - cols, index, index - cols - 1, index, index - 1);
      }
    }
  }
  function jointAt(x, y) {
    return this.vertices[Math.round(y / spacing) * cols + Math.round(x / spacing)];
  }
  const rig = { id, w, h, vertices, faces, center, ground, joints, texture, jointAt };
  if (id === 0) {
    // The hammer meets the pauldron in the source painting. They share
    // an outline but rotate independently. The rigid head and the arm
    // use the same camera, grip coordinates and depth buffer.
    const head = texture.slice(), sleeve = texture.slice();
    for (let v = 0; v < h; v++) {
      const edge = v < 120 ? 289 : v < 127 ? 294 + (v - 120) * 1.78 : v < 146 ? 308 : 320;
      for (let u = 0; u < w; u++) {
        const alpha = 4 * (v * w + u) + 3;
        if (v < 184 && u >= edge) sleeve[alpha] = 0;
        else if (v >= 187 || u < edge) head[alpha] = 0;
        // Continue the lower rim under the small area obscured by the armor.
        if (v >= 120 && v < 137 && u < edge && u >= 293) {
          const from = 4 * ((v + 4) * w + u + 19);
          for (let k = 0; k < 4; k++) head[alpha - 3 + k] = texture[from + k];
        }
      }
    }
    const rigid = new Float32Array(joints.length + 1);
    rigid[1] = 1;
    const hammer = { ...rig, texture: head,
      faces: faces.filter((_, j) => {
        const first = vertices[faces[j - j % 3]];
        return first.u >= 276 && first.v < 190;
      }),
      vertices: vertices.slice(0, cols * (ceil(190 / spacing) + 1))
        .map(vertex => ({ ...vertex, skin: rigid, z: h * 0.075 })),
    };
    rig.swingRig = { ...rig, texture: sleeve, hammer };
  }
  return rig;
}

// Bone rotations are around the local shoulder, hip and neck axes. A second
// rotation at the wrist lets the head of the hammer follow through on impact.
function transforms(rig, t, o) {
  const { id, ground } = rig;
  const { swing = 0, arm = 0, nod = 0, run = 0, reach = 0, jump = 0, squat = 0, lean = 0 } = o;
  const stride = run * sin(t * 21 + id);
  const air = min(1, jump / 112);
  return rig.joints.map(([name, x, y]) => {
    let roll = 0, yaw = 0, pitch = 0, dx = 0, dy = 0, dz = 0;
    if (name === "face") {
      roll = 0.55 * nod - 0.26 * lean + 0.031 * cos(t * 4.8 + id);
      yaw = 0.071 * sin(t * 3.1 + id) - 0.095 * swing;
      pitch = -0.55 * nod + 0.08 * squat;
    } else if (name === "hand" || name === "guard") {
      const forward = name === "hand";
      const pose = forward ? swing : arm;
      const side = x > rig.center ? 1 : -1;
      roll = pose * (id === 1 ? 0.36 : id === 0 || id === 3 ? 0.79 : 0.65) + (forward ? 1 : -1) * (0.069 * sin(4 * t + id) + 0.16 * stride);
      yaw = -side * (0.23 * abs(pose) + 0.21 * reach / 24);
      pitch = -0.27 * pose;
      dx = forward ? reach * 0.72 : 0;
      dz = 22 * abs(pose) + (forward ? reach : 0);
    } else if (name === "cloth") {
      roll = 0.12 * sin(t * 6) + 0.19 * air;
      yaw = 0.33 * cos(t * 5 + id);
    } else {
      const side = name === "leg" ? 1 : -1;
      const range = [5, 7, 8].includes(id) ? 0.52 : 1;
      roll = range * (side * (0.21 * air + 0.13 * squat) + 0.29 * stride - 0.39 * lean);
      pitch = range * side * (0.48 * stride + 0.21 * air);
      dy = -(abs(stride) * 11 + 8 * air) * (stride * side >= 0 ? 1 : 0) - squat * ground * 0.084;
    }
    return { x, y, dx, dy, dz, cr: cos(roll), sr: sin(roll), cy: cos(yaw), sy: sin(yaw),
      cp: cos(pitch), sp: sin(pitch) };
  });
}

function project(rig, t, o, scale) {
  const { center, ground, id } = rig;
  const { lean = 0, swing = 0, hit = 0, squat = 0, run = 0, turn = 0, wrist = 0 } = o;
  const wave = sin(t * 4.82 + id);
  const pitch = -0.12 * hit + 0.16 * squat + 0.075 * sin(t * 3.4 + id) + 0.12 * lean;
  const yaw = turn + 0.115 * sin(t * 3.8 + id) + 0.29 * swing - 0.19 * lean;
  const roll = lean + wave * 0.027 - 0.08 * hit;
  const cp = cos(pitch), sp = sin(pitch), cy = cos(yaw), sy = sin(yaw), cr = cos(roll), sr = sin(roll);
  const joints = transforms(rig, t, o);
  const waist = ground * 0.78;
  const lift = wave * 4 + 9 * abs(run * sin(t * 21 + id)) + ground * 0.12 * squat;
  const focal = rig.h * 5.9;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const vertex of rig.vertices) {
    const {u, v, z, skin} = vertex;
    let x = u, y = v, depth = z;
    for (let i = 0; i < joints.length; i++) {
      const weight = skin[i + 1];
      if (weight < 0.001) continue;
      const bone = joints[i];
      let a = u - bone.x, b = v - bone.y;
      if (id === 0 && i === 0 && wrist) {
        const grip = rig.hammer
          ? max(smooth((v - 164) / 16) * smooth((u - 295) / 26),
              smooth((v - 222) / 35) * smooth((u - 275) / 13))
          : 1;
        const theta = wrist * grip;
        const extension = 1 + 0.22 * (o.force || 0) * grip;
        a = 322 - bone.x + ((u - 322) * cos(theta) - (v - 224) * sin(theta)) * extension;
        b = 224 - bone.y + ((u - 322) * sin(theta) + (v - 224) * cos(theta)) * extension;
      }
      const localZ = z - 0.085 * rig.h;
      const xx = a * bone.cy + localZ * bone.sy;
      const zz = localZ * bone.cy - a * bone.sy;
      const yy = b * bone.cp - zz * bone.sp;
      x += (bone.x + bone.dx + xx * bone.cr - yy * bone.sr - u) * weight;
      y += (bone.y + bone.dy + xx * bone.sr + yy * bone.cr - v) * weight;
      depth += (bone.dz + zz * bone.cp + b * bone.sp - localZ) * weight;
    }
    x -= center;
    y -= waist;
    depth -= rig.h * 0.1;
    const X = x * cy + depth * sy;
    const Z = depth * cy - x * sy;
    const Y = y * cp - Z * sp;
    vertex.depth = Z * cp + y * sp;
    const perspective = scale * focal / (focal - vertex.depth);
    vertex.x = (X * cr - Y * sr) * perspective;
    vertex.y = (X * sr + Y * cr) * perspective + (waist - ground + lift) * scale;
    left = min(left, vertex.x);
    right = max(right, vertex.x);
    top = min(top, vertex.y);
    bottom = max(bottom, vertex.y);
  }
  return { left: floor(left) - 1, top: floor(top) - 1, w: ceil(right - left) + 3, h: ceil(bottom - top) + 3 };
}

// Rasterize the posed triangles with a depth buffer, so a hand can cross
// in front of the torso without opening seams or painting over the face.
function triangle(surface, a, b, c, rig) {
  const { w, h, left, top, pixels, zBuffer, light } = surface;
  const {texture, w: stride} = rig;
  const bx = b.x - a.x, by = b.y - a.y, cx = c.x - a.x, cy = c.y - a.y;
  const det = bx * cy - cx * by;
  if (abs(det) < 0.0001) return;
  const startX = max(0, ceil(min(a.x, b.x, c.x) - left));
  const endX = min(w - 1, floor(max(a.x, b.x, c.x) - left));
  const startY = max(0, ceil(min(a.y, b.y, c.y) - top));
  const endY = min(h - 1, floor(max(a.y, b.y, c.y) - top));
  const bz = b.depth - a.depth, cz = c.depth - a.depth;
  const nx = by * cz - bz * cy, ny = bz * cx - bx * cz;
  const nz = det / surface.scale;
  const diffuse = (nx * light - ny * 0.48 + abs(nz) * 0.8) / sqrt(nx * nx + ny * ny + nz * nz);
  const shade = 0.91 + 0.16 * diffuse;
  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      const dx = x + left - a.x, dy = y + top - a.y;
      const p = (dx * cy - dy * cx) / det, q = (dy * bx - dx * by) / det;
      if (p < -1e-6 || q < -1e-6 || p + q > 1.000001) continue;
      const dest = y * w + x;
      const z = a.depth + p * bz + q * cz;
      if (z < zBuffer[dest]) continue;
      const u = a.u + p * (b.u - a.u) + q * (c.u - a.u);
      const v = a.v + p * (b.v - a.v) + q * (c.v - a.v);
      const i = min(stride - 2, max(0, floor(u))), j = min(rig.h - 2, max(0, floor(v)));
      const off = 4 * (j * stride + i), below = off + stride * 4;
      const du = u - i, dv = v - j;
      const aa = (1 - du) * (1 - dv), ab = du * (1 - dv), ba = (1 - du) * dv, bb = du * dv;
      const alpha = texture[off + 3] * aa + texture[off + 7] * ab + texture[below + 3] * ba + texture[below + 7] * bb;
      if (alpha < 1) continue;
      // Across coincident edges, keep the sample with greater coverage.
      if (rig.id === 0 && abs(zBuffer[dest] - z) < 0.001 && pixels[4 * dest + 3] > alpha) continue;
      zBuffer[dest] = z;
      for (let k = 0; k < 3; k++) {
        const color = texture[off + k] * aa + texture[off + 4 + k] * ab + texture[below + k] * ba + texture[below + 4 + k] * bb;
        pixels[4 * dest + k] = color * shade;
      }
      pixels[4 * dest + 3] = alpha;
    }
  }
}

export function renderRig(rig, t, pose, scale) {
  const bounds = project(rig, t, pose, scale);
  if (rig.hammer) {
    const other = project(rig.hammer, t, pose, scale);
    const right = max(bounds.left + bounds.w, other.left + other.w);
    const bottom = max(bounds.top + bounds.h, other.top + other.h);
    bounds.left = min(bounds.left, other.left);
    bounds.top = min(bounds.top, other.top);
    bounds.w = right - bounds.left;
    bounds.h = bottom - bounds.top;
  }
  const {w, h, left, top} = bounds;
  const image = createCanvas(w, h);
  const ctx = image.getContext("2d");
  const data = ctx.createImageData(w, h);
  const surface = { ...bounds, scale, pixels: data.data, zBuffer: new Float32Array(w * h).fill(-Infinity),
    light: 0.57 * sin(3 * t + rig.id) };
  for (const part of rig.hammer ? [rig, rig.hammer] : [rig]) {
    const { vertices, faces } = part;
    for (let i = 0; i < faces.length; i += 3)
      triangle(surface, vertices[faces[i]], vertices[faces[i + 1]], vertices[faces[i + 2]], part);
  }
  ctx.putImageData(data, 0, 0);
  return { image, x: left / scale, y: top / scale, w: w / scale, h: h / scale };
}
