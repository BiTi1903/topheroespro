import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const palettes = [
  ["#a95a31", "#ebad68", "#502d28", "#ffa441"],
  ["#538ba4", "#d5f6fb", "#285579", "#7bebff"],
  ["#554266", "#a49ab2", "#2e2444", "#ffa55c"],
  ["#326469", "#b0c9b8", "#254254", "#62eee0"],
  ["#c1ac94", "#fff3d8", "#9e8270", "#ffdd79"],
];

export function fortress(index: number) {
  const [rock, stone, roof, glow] = palettes[index];
  const group = new T.Group();
  const batches = new Map<string, T.BufferGeometry[]>();
  function place(
    shape: T.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number,
    sx = 1,
    sy = 1,
    sz = 1,
    tilt = 0,
  ) {
    const g = shape.index ? shape.toNonIndexed() : shape;
    if (g !== shape) shape.dispose();
    g.deleteAttribute("uv");
    g.scale(sx, sy, sz).rotateZ(tilt).translate(x, y, z);
    if (!batches.has(color)) batches.set(color, []);
    batches.get(color)!.push(g);
  }
  function block(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color = stone,
  ) {
    place(new T.BoxGeometry(w, h, d), color, x, y, z);
  }
  function tower(x: number, z: number, height: number, r: number) {
    place(
      new T.CylinderGeometry(r, r * 1.16, height, 10),
      stone,
      x,
      height / 2,
      z,
    );
    place(
      new T.CylinderGeometry(r * 1.18, r, 0.25, 10),
      rock,
      x,
      height - 0.14,
      z,
    );
    place(
      new T.ConeGeometry(r * 1.45, r * 2.7, 10),
      roof,
      x,
      height + r * 1.35,
      z,
    );
    place(new T.SphereGeometry(0.09, 6, 4), glow, x, height + r * 2.7, z);
    for (const level of [0.3, 0.68]) {
      place(
        new T.CylinderGeometry(r * 1.06, r * 1.06, 0.09, 10),
        rock,
        x,
        height * level - 0.25,
        z,
      );
      for (const angle of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
        const slit = new T.BoxGeometry(0.13, 0.36, 0.09).rotateY(angle);
        place(
          slit,
          glow,
          x + Math.sin(angle) * r * 1.06,
          height * level,
          z + Math.cos(angle) * r * 1.06,
        );
      }
    }
    if (height > 3) {
      block(x, height + r * 2.7 + 0.37, z, 0.04, 0.8, 0.04, rock);
      place(
        new T.ConeGeometry(0.26, 0.7, 3).rotateZ(-Math.PI / 2),
        glow,
        x + 0.31,
        height + r * 2.7 + 0.62,
        z,
        1,
        1,
        0.15,
      );
    }
  }
  place(
    new T.CylinderGeometry(4.4, 3.15, 1.15, 11),
    rock,
    0,
    -0.65,
    0,
    1,
    1,
    0.82,
  );
  place(new T.ConeGeometry(3.3, 3.6, 9), roof, 0, -2.98, 0, 1, -1, 0.8);
  place(
    new T.CylinderGeometry(4.32, 4.4, 0.18, 11),
    stone,
    0,
    -0.08,
    0,
    1,
    1,
    0.82,
  );
  tower(0, -0.55, 4.5, 0.95);
  for (const x of [-2.25, 2.25]) {
    tower(x, -1.65, 2.7, 0.55);
    tower(x, 1.55, 2.2, 0.54);
    block(x, 0.78, 0, 0.36, 1.56, 3.2);
    block(x * 0.71, 0.73, 1.55, 1.45, 1.46, 0.38);
    for (let k = 0; k < 6; k++)
      block(x, 1.65, -1.2 + k * 0.49, 0.42, 0.35, 0.28);
    tower(x * 0.42, 1.65, 2.7, 0.41);
  }
  block(0, 1.95, 1.6, 2.05, 0.55, 0.63);
  for (let i = -3; i <= 3; i++)
    block(i * 0.22, 1.42, 1.77, 0.045, 0.6, 0.08, roof);
  for (let i = -2; i <= 2; i++)
    block(i * 0.41, 2.32, 1.61, 0.22, 0.23, 0.52, stone);
  if (index === 2) {
    place(new T.TorusGeometry(1.1, 0.065, 8, 60), glow, -2.8, 4.9, -2.7);
    place(
      new T.SphereGeometry(1.06, 24, 16),
      "#231e34",
      -2.8,
      4.9,
      -2.7,
      1,
      1,
      0.9,
    );
  }
  block(0, -0.02, 2.65, 1.1, 0.18, 2.5, rock);
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4,
      x = Math.cos(a) * 3.55,
      z = Math.sin(a) * 2.6;
    if (index === 0) {
      // Bare branching trunks around the sandstone rim
      place(
        new T.CylinderGeometry(0.035, 0.16, 0.95, 5),
        roof,
        x,
        0.42,
        z,
        1,
        1,
        1,
        0.2 * Math.sin(a),
      );
      place(
        new T.ConeGeometry(0.09, 0.72, 5),
        roof,
        x + 0.16,
        0.86,
        z,
        1,
        1,
        1,
        -0.55,
      );
    } else if (index === 1) {
      place(
        new T.OctahedronGeometry(0.6),
        glow,
        x,
        0.5,
        z,
        0.46,
        1.6,
        0.62,
        0.32 * Math.sin(a),
      );
    } else if (index === 4) {
      place(
        new T.IcosahedronGeometry(0.86, 1),
        "#f1e9e2",
        x,
        -0.96,
        z,
        1.55,
        0.75,
        1.1,
      );
    }
  }
  if (index === 3) {
    for (let i = 0; i < 5; i++) {
      const wave = new T.CatmullRomCurve3([
        new T.Vector3(-4, -0.3, i * 0.57 - 2),
        new T.Vector3(-3.8, 1.2, i * 0.57 - 2),
        new T.Vector3(-3.1, 1.95, i * 0.57 - 2),
        new T.Vector3(-2.8, 1.76, i * 0.57 - 2),
      ]);
      place(
        new T.TubeGeometry(wave, 14, 0.36, 8, false),
        i === 4 ? "#b5ffef" : "#159c9d",
        0,
        0,
        0,
      );
    }
  }
  for (const [color, shapes] of batches) {
    const mesh = new T.Mesh(
      mergeGeometries(shapes),
      new T.MeshStandardMaterial({
        color,
        flatShading: true,
        roughness: 0.74,
        emissive: color === glow ? color : 0,
        emissiveIntensity: 0.42,
      }),
    );
    group.add(mesh);
    shapes.forEach((g) => g.dispose());
  }
  group.userData.season = index + 1;
  return group;
}
