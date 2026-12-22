// Encodes every image the site serves from the one source painting.
// Run `pnpm images` after changing assets/jungle-banner.png, then commit the output.
import { mkdir, stat } from "node:fs/promises"
import sharp from "sharp"

const SOURCE = "assets/jungle-banner.png"
const HERO_WIDTHS = [640, 960, 1200, 1600, 2176]

const avif = { quality: 52, effort: 6 }
const webp = { quality: 78, effort: 6 }

const outputs = [
  ...HERO_WIDTHS.flatMap((width) => [
    [`public/art/jungle-${width}.avif`, (i) => i.resize(width).avif(avif)],
    [`public/art/jungle-${width}.webp`, (i) => i.resize(width).webp(webp)],
  ]),
  ...Object.entries({
    giraffe: [2060, 0, 560],
    "giraffe-hello": [165, 60, 420],
    lion: [0, 470, 690],
    zebra: [640, 585, 500],
    "zebra-brush": [1920, 560, 480],
  }).map(([name, [left, top, size]]) => [
    `public/art/${name}.webp`,
    (i) => i.extract({ left, top, width: size, height: size }).resize(400).webp(webp),
  ]),
  // Next.js serves these two by file convention.
  ["app/icon.png", (i) => i.extract({ left: 40, top: 520, width: 600, height: 600 }).resize(96).png({ palette: true })],
  ["app/apple-icon.png", (i) => i.extract({ left: 40, top: 520, width: 600, height: 600 }).resize(180).png({ palette: true })],
  // The picture shown when someone shares a link.
  ["public/art/share.jpg", (i) => i.resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true })],
]

await mkdir("public/art", { recursive: true })
await Promise.all(outputs.map(([file, encode]) => encode(sharp(SOURCE)).toFile(file)))

for (const [file] of outputs) {
  console.log(`${((await stat(file)).size / 1024).toFixed(0).padStart(5)} KB  ${file}`)
}
