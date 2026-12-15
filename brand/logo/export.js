const sharp = require('sharp')
const fs = require('fs')
const path = require('path')

const dir = __dirname
const widths = [2400, 1600, 1200, 800, 400, 200]

async function alphaFromLuminance(buf, { mode, rgb }) {
  // mode 'dark-on-light': text is dark, bg light -> alpha = 255 - luminance
  // mode 'light-on-dark': text is light, bg dark -> alpha = luminance
  const img = sharp(buf).ensureAlpha()
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    const alpha = mode === 'dark-on-light' ? 255 - lum : lum
    out[i] = rgb[0]
    out[i + 1] = rgb[1]
    out[i + 2] = rgb[2]
    out[i + 3] = Math.round(alpha)
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

async function run() {
  const onLight = await sharp(path.join(dir, 'master-on-light.png')).trim().toBuffer()
  const onDark = await sharp(path.join(dir, 'master-on-dark.png')).trim().toBuffer()

  // pad trimmed masters with consistent clearspace (10% of height each side)
  const metaLight = await sharp(onLight).metadata()
  const padLight = Math.round(metaLight.height * 0.35)
  const onLightPadded = await sharp(onLight)
    .extend({ top: padLight, bottom: padLight, left: padLight, right: padLight, background: '#FFFFFF' })
    .toBuffer()

  const metaDark = await sharp(onDark).metadata()
  const padDark = Math.round(metaDark.height * 0.35)
  const onDarkPadded = await sharp(onDark)
    .extend({ top: padDark, bottom: padDark, left: padDark, right: padDark, background: '#191919' })
    .toBuffer()

  const inkTransparent = await alphaFromLuminance(onLightPadded, { mode: 'dark-on-light', rgb: [25, 25, 25] })
  const whiteTransparent = await alphaFromLuminance(onDarkPadded, { mode: 'light-on-dark', rgb: [255, 255, 255] })

  fs.writeFileSync(path.join(dir, 'wordmark-ink-transparent-master.png'), inkTransparent)
  fs.writeFileSync(path.join(dir, 'wordmark-white-transparent-master.png'), whiteTransparent)

  for (const w of widths) {
    await sharp(inkTransparent).resize({ width: w }).png()
      .toFile(path.join(dir, `png/wordmark-ink-transparent-${w}.png`))
    await sharp(whiteTransparent).resize({ width: w }).png()
      .toFile(path.join(dir, `png/wordmark-white-transparent-${w}.png`))
    await sharp(onLightPadded).resize({ width: w }).png()
      .toFile(path.join(dir, `png/wordmark-ink-on-light-${w}.png`))
    await sharp(onDarkPadded).resize({ width: w }).png()
      .toFile(path.join(dir, `png/wordmark-white-on-dark-${w}.png`))
  }

  // square "A" monogram favicons — a wordmark doesn't read at 16-48px, so favicons
  // use just the first letter, same weight/color, centered on a square canvas.
  // Interim stand-in until owner approves a dedicated monogram mark.
  const monogramSvg = (size, fg, bg) => Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" fill="${bg}"/>
      <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle"
        font-family="Arial, Helvetica, sans-serif" font-weight="700"
        font-size="${Math.round(size * 0.62)}" fill="${fg}">A</text>
    </svg>`)

  for (const size of [16, 32, 48, 180, 192, 512]) {
    await sharp(monogramSvg(size, '#191919', '#FFFFFF'))
      .png()
      .toFile(path.join(dir, `favicon/favicon-${size}.png`))
  }

  console.log('done')
}

run()
