// Generate only display-size web assets. Full models, film posters and map inputs stay intact.
import { mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = "public/images";
const targets = [];
function preview(file, width, quality = 82) {
  targets.push({ file, width, quality });
}

for (const dir of ["hero-skins", "skins"]) {
  for (const file of await readdir(join(root, dir))) {
    if (file.endsWith("-160.webp")) preview(dir + "/" + file, 160, 90);
  }
}
for (const poster of ["den-hien-nha", "cam-nang-demo-coming-soon-poster", "cam-nang-topheroes-pro-poster",
  "gioi-thieu-web-poster", "gioi-thieu-9-tinh-nang-poster"]) {
  preview("art/" + poster + ".webp", 320);
}
for (const kind of ["castle", "outfit", "hero"]) preview("art/prompt-" + kind + ".webp", 256, 30);
for (const banner of ["mage", "company", "treasury", "citadel"]) preview("art/" + banner + ".webp", 640, 78);
for (const scene of ["company", "fortress"]) preview("home/journey/" + scene + ".webp", 720, 74);
preview("formation/crystal.webp", 224, 88);
preview("formation/galaxy.webp", 896);
preview("adventure/regions-map.webp", 640, 84);
preview("adventure/items-map.webp", 384, 88);

async function encode({ file, width, quality }) {
  const output = join(root, "previews", file);
  await mkdir(dirname(output), { recursive: true });
  await sharp(join(root, file)).resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 100, smartSubsample: true }).toFile(output);
}

for (let offset = 0; offset < targets.length; offset += 6) {
  await Promise.all(targets.slice(offset, offset + 6).map(encode));
}
console.log(`Prepared ${targets.length} web previews.`);
