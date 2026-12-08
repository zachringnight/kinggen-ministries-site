// Builds public/brand/curated/logo/stone-mark.webp from the designer's original icon SVG:
// the SVG embeds the full-color stone art and a white silhouette mask at 2084px.
// Mask -> alpha gives the exact original stones (with ground shadow) on transparency.
import { readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const SRC =
  "assets/brand-source/kinggen-logo and background files/logo/USE-FOR_navbar-favicon-footer_icon-only_white-bg_960x960.svg";
const OUT = "public/brand/curated/logo/stone-mark.webp";

const svg = readFileSync(SRC, "utf8");
const images = [...svg.matchAll(/data:image\/png;base64,([^"]+)"/g)].map((m) => Buffer.from(m[1], "base64"));
if (images.length !== 6) throw new Error(`Expected 6 embedded images, found ${images.length}`);

const [maskBuf, , , artBuf] = images;
const mask = sharp(maskBuf).greyscale();
const { width, height } = await mask.metadata();
if (width !== 2084 || height !== 2084) throw new Error(`Unexpected mask size ${width}x${height}`);

const maskRaw = await mask.raw().toBuffer();
const rowHasInk = (y) => {
  for (let x = 0; x < width; x += 2) if (maskRaw[y * width + x] > 20) return true;
  return false;
};
// Stones end at the first fully empty row below y=300 (the wordmark sits underneath).
let stonesEnd = 300;
while (stonesEnd < height && rowHasInk(stonesEnd)) stonesEnd++;

let top = height,
  left = width,
  right = 0,
  bottom = 0;
for (let y = 0; y < stonesEnd; y++) {
  for (let x = 0; x < width; x++) {
    if (maskRaw[y * width + x] > 20) {
      if (y < top) top = y;
      if (y > bottom) bottom = y;
      if (x < left) left = x;
      if (x > right) right = x;
    }
  }
}
const box = { left, top, width: right - left + 1, height: bottom - top + 1 };

const alpha = await sharp(maskBuf).greyscale().extract(box).raw().toBuffer();
await sharp(artBuf)
  .extract(box)
  .joinChannel(alpha, { raw: { width: box.width, height: box.height, channels: 1 } })
  .webp({ quality: 86, alphaQuality: 90, effort: 6 })
  .toFile(OUT);

console.log(`stone-mark.webp ${box.width}x${box.height} ${Math.round(statSync(OUT).size / 1024)} KB`);
