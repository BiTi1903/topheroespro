import { createCanvas } from "@napi-rs/canvas";
import { texture, fbm } from "./cosmos.mjs";

// Shadow, midtone, rim light and cloud speed in hero order.
const skies = [
  ["#070e36", "#356def", "#ceffff", 66],
  ["#350e27", "#e4712d", "#fff6a3", -174],
  ["#042029", "#199d75", "#f9ffbd", 32],
  ["#1e0622", "#ca2448", "#ffb945", -51],
  ["#021335", "#008597", "#77ffe0", 125],
  ["#130426", "#642eaa", "#ff82ea", -36],
  ["#3c0b3a", "#ef426c", "#ffbc54", 147],
  ["#26061a", "#cb3213", "#ffcb5b", -72],
  ["#0a3866", "#57cabe", "#fff8b9", 18],
];
const clamp = (v) => Math.max(0, Math.min(v, 1));
const rgb = (hex) => hex.slice(1).match(/../g).map((k) => parseInt(k, 16));
const mix = (a, b, t) => a + (b - a) * t;
let current;
// Relight the stone and skyline together, retaining the relief in the arena painting.
function paint(arena, id) {
  const [dark, mid, light] = skies[id].slice(0, 3).map(rgb);
  const {width, height} = arena;
  const plate = createCanvas(width, height);
  const ctx = plate.getContext("2d");
  ctx.drawImage(arena, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height);
  const data = pixels.data;
  const ramp = Array.from({ length: 256 }, (_, i) =>
    mid.map((v, k) => i < 118 ? mix(dark[k], v, (i / 118) ** 1.46) :
      mix(v, light[k], clamp((i - 118) / 121))));
  for (let y = 0; y < height; y++) {
    const weight = 0.86 - 0.45 * clamp((y / height - 0.3) * 5);
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const color = ramp[(data[i] + 2 * data[i + 1] + data[i + 2]) >> 2];
      for (let k = 0; k < 3; k++) data[i + k] = mix(data[i + k], color[k], weight);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const clouds = texture(2000, 460, (x, y) => {
    const u = 1.9 * x + id * 9, v = 3.4 * y;
    const warp = fbm(u * 1.6, v * 1.2);
    const mass = fbm(u * 2.6 + warp, v * 2.4 + 2 * warp, 8);
    const wisps = fbm(u * 6.6 + warp, v * 9 + mass + 1.6 * warp);
    const heat = clamp(0.49 + warp * 0.58 + mass * 0.48 + wisps * 0.25 + 0.4 * y);
    const rim = clamp((heat - 0.58) * 2.25);
    const color = mid.map((m, k) => mix(mix(dark[k], m, heat ** 1.5), light[k], rim));
    return [...color, 240 * clamp((0.45 - y + 0.12 * mass) * 2.2)];
  });
  current = { id, clouds, plate };
}
export function weather(g, arena, id, offset, clock, strength) {
  if (current?.id !== id) paint(arena, id);
  const [dark, mid, light, speed] = skies[id];
  g.save();
  g.globalAlpha *= strength;
  g.drawImage(current.plate, -85 + offset, -49, 1770, 996);
  g.drawImage(current.clouds, -945 + speed * (clock - 3.2), -128, 3500, 588);
  const haze = g.createLinearGradient(0, 120, 0, 830);
  haze.addColorStop(0, mid + "00");
  haze.addColorStop(0.34, light + "40");
  haze.addColorStop(0.44, mid + "26");
  haze.addColorStop(1, dark + "75");
  g.fillStyle = haze;
  g.fillRect(-150, 90, 1900, 920);
  g.restore();
}
