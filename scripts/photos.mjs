// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진과 목록용 작은 사진(폭 720, `-s`).
// 도면(plan)은 흰 종이와 검은 선을 화면의 도면지와 먹색으로 바꾼다. 색은 globals.css 의 --paper, --line-ink 와 같다.
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {장소}/{plan,during,after}.png
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const PAPER = [0xf6, 0xf5, 0xf2]
const INK = [0x1c, 0x1b, 0x19]
const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })

/** 연필 얼룩처럼 옅은 회색은 종이로 보낸다. */
async function drawing(file) {
  const gray = await sharp(file).grayscale().linear(1.12, -14).toColourspace('srgb').removeAlpha().png().toBuffer()
  // 도면 가장자리에 그려진 테두리는 종이로 덮는다.
  const { width, height } = await sharp(gray).metadata()
  const EDGE = 5
  const clean = await sharp(gray)
    .extract({ left: EDGE, top: EDGE, width: width - EDGE * 2, height: height - EDGE * 2 })
    .extend({ top: EDGE, bottom: EDGE, left: EDGE, right: EDGE, background: '#fff' })
    .png()
    .toBuffer()
  return sharp(clean)
    .linear(PAPER.map((paper, i) => (paper - INK[i]) / 255), INK)
    .png()
    .toBuffer()
}

const places = readdirSync(source, { withFileTypes: true }).filter((entry) => entry.isDirectory())
for (const { name: place } of places)
  for (const file of readdirSync(join(source, place)).filter((file) => /\.(png|jpe?g|webp)$/.test(file))) {
    const { name } = parse(file)
    const out = `public/site/${place}-${name}`
    const path = join(source, place, file)
    const photo = sharp(name === 'plan' ? await drawing(path) : path).rotate()
    const large = await photo.clone().webp({ quality: 80 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 76 }).toFile(`${out}-s.webp`)
    console.log(out, `${large.width}x${large.height}`, `${Math.round(large.size / 1024)}KB`)
  }
