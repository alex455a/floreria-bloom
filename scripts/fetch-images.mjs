// Downloads the Higgsfield originals listed in lib/images.json and writes
// light WebP versions to public/assets. Petal sheets (3x3 grids) are also
// cut into individual petals: petal-<id>-<n>.webp.
// Runs automatically before `npm run build` and `npm run dev`.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const list = JSON.parse(await fs.readFile(path.join(root, "lib/images.json"), "utf8"));
const out = path.join(root, "public/assets");
await fs.mkdir(out, { recursive: true });

const SIZE = { bouquet: 1600, single: 1400, bud: 1200, petals: 1800 };

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function cutPetals(buf, id) {
  const img = sharp(buf);
  const { width, height } = await img.metadata();
  const tw = Math.floor(width / 3);
  const th = Math.floor(height / 3);
  let n = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const tile = await sharp(buf)
        .extract({ left: c * tw, top: r * th, width: tw, height: th })
        .png()
        .toBuffer();
      try {
        const trimmed = await sharp(tile).trim({ threshold: 10 }).resize({ width: 220, height: 220, fit: "inside" }).webp({ quality: 82, alphaQuality: 90 }).toBuffer();
        n++;
        await fs.writeFile(path.join(out, `petal-${id}-${n}.webp`), trimmed);
      } catch {
        // empty tile: skip
      }
    }
  }
  return n;
}

let ok = 0;

for (const [name, url] of Object.entries(list)) {
  const kind = name.split("-")[0];
  const target = path.join(out, `${name}.webp`);
  if (await exists(target)) {
    ok++;
    continue;
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const max = SIZE[kind] ?? 1400;
    await sharp(buf).resize({ width: max, height: max, fit: "inside", withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(target);
    if (kind === "petals") await cutPetals(buf, name.slice("petals-".length));
    ok++;
    console.log(`✓ ${name}`);
  } catch (e) {
    console.warn(`✗ ${name}: ${e.message}`);
  }
}
console.log(`${ok}/${Object.keys(list).length} images ready in public/assets`);
