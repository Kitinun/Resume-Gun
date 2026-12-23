// Writes resized copies of the gallery photos to public/image/opt/.
// Run after adding or replacing a photo:  npm run images
import sharp from "sharp";
import { mkdirSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { GALLERY_WIDTHS, optimized } from "./src/lib/images.js";

const SOURCES = ["public/image/wedding", "public/image/hobby"];
const OUT = "public/image/opt";

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

mkdirSync(OUT, { recursive: true });

for (const file of SOURCES.flatMap(walk).filter((f) => f.endsWith(".webp"))) {
  const src = "/" + file.replace(/^public\//, "");
  for (const width of GALLERY_WIDTHS) {
    const target = "public" + optimized(src, width);
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72, effort: 6 })
      .toFile(target);
  }
  console.log("✓", src);
}
