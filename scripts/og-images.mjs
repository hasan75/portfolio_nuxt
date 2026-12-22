/**
 * Renders the share images (public/og/*.png, 1200×630) and the PNG icons with a locally installed Chrome.
 * Run `pnpm og` after changing a page's `share` text in shared/routes.ts, and commit the results.
 * Needs a network connection for the web fonts. Set CHROME to use another browser binary.
 */
import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { SITE_PAGES, shareImage } from '../shared/routes.ts'
import { pathFrom, ridgeProfile } from '../app/utils/relief.ts'

const PUBLIC = new URL('../public/', import.meta.url)
const W = 1200
const H = 630
const FONTS = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300..800;1,8..60,300..800&family=JetBrains+Mono:wght@300..700&display=block'

/** Three layers of hills, far to near, with contour lines under each ridge; the nearest ridge is vermilion. */
function hills() {
  const layers = [
    { fill: '#141A13', ridge: 'rgba(233,228,212,.22)', spec: { seed: 7, base: 0.86, noise: 0.006, peaks: [[0.62, 0.17, 0.2], [0.95, 0.24, 0.17]] } },
    { fill: '#12170F', ridge: 'rgba(233,228,212,.3)', spec: { seed: 21, base: 0.92, noise: 0.006, peaks: [[0.4, 0.08, 0.2], [0.8, 0.19, 0.16]] } },
    { fill: '#0B0E0A', ridge: '#E0573A', spec: { seed: 4, base: 0.965, noise: 0.005, peaks: [[0.15, 0.04, 0.2], [0.98, 0.17, 0.2]] } },
  ]
  return layers.map(({ fill, ridge, spec }) => {
    const y = ridgeProfile(W, H, spec)
    const line = (drop) => {
      const pts = []
      for (let x = -10; x <= W + 10; x += 5) pts.push([x, y(x) + drop])
      return pathFrom(pts)
    }
    const contours = [14, 30, 48, 68, 90].map(d => `<path d="${line(d)}" stroke="rgba(233,228,212,.07)"/>`).join('')
    return `<path d="${line(0)}L${W + 10} ${H}L-10 ${H}Z" style="fill:${fill}"/>${contours}<path d="${line(0)}" stroke="${ridge}" stroke-width="2"/>`
  }).join('')
}

function shareHtml(page, portrait) {
  const home = page.path === '/'
  const size = home ? 112 : page.share.title.length > 50 ? 62 : 72
  return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>
    * { box-sizing: border-box; margin: 0 }
    body { width: ${W}px; height: ${H}px; overflow: hidden; background: #10140F; color: #E9E4D4; font-family: "Source Serif 4"; position: relative }
    svg { position: absolute; inset: 0; fill: none }
    .mono { font: 400 22px "JetBrains Mono"; letter-spacing: .04em; color: #A7AD98 }
    .mono b { color: #E0573A; font-weight: 600 }
    .copy { position: absolute; left: 72px; top: 64px; width: ${home ? 700 : 1000}px }
    h1 { font-size: ${size}px; font-weight: 380; line-height: 1.08; letter-spacing: -.022em; margin-top: 34px; text-wrap: balance }
    .sub { font-size: 32px; line-height: 1.35; color: #A7AD98; margin-top: 26px; ${home ? '' : 'color: #E9E4D4;'} }
    img { position: absolute; right: 72px; top: 64px; width: 320px; height: 320px; object-fit: cover; border: 1px solid rgba(233,228,212,.18) }
  </style><svg viewBox="0 0 ${W} ${H}">${hills()}</svg>
  <div class="copy"><p class="mono">${home ? 'Field Manual · ' : '<b>§</b> '}${page.share.label}</p>
  <h1>${page.share.title}</h1><p class="sub">${home ? 'Software engineer and MSc student at DTU.' : 'Hasan Ahmed · Software Engineer'}</p></div>
  ${home ? `<img src="${portrait}">` : ''}`
}

const iconHtml = (svg, px, square) =>
  `<!doctype html><style>*{margin:0}svg{display:block;width:${px}px;height:${px}px}</style>${square ? svg.replace(' rx="4"', '') : svg}`

const profile = await mkdtemp(join(tmpdir(), 'og-images-'))
const chrome = spawn(process.env.CHROME ?? 'google-chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] })

try {
  const endpoint = await new Promise((resolve, reject) => {
    let log = ''
    chrome.on('error', reject)
    chrome.on('exit', () => reject(new Error(`Chrome closed early:\n${log}`)))
    chrome.stderr.on('data', (d) => {
      log += d
      const m = log.match(/DevTools listening on (ws:\S+)/)
      if (m) resolve(m[1])
    })
  })
  const targets = await (await fetch(`http://${new URL(endpoint).host}/json`)).json()
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject })

  let id = 0
  const waiting = new Map()
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data)
    if (!waiting.has(m.id)) return
    const { resolve, reject } = waiting.get(m.id)
    waiting.delete(m.id)
    if (m.error) reject(new Error(m.error.message))
    else resolve(m.result)
  }
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    waiting.set(++id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })

  async function shoot(html, width, height, file, needsFonts) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
    const { frameTree } = await send('Page.getFrameTree')
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html })
    const { result } = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const link = document.querySelector('link')
        if (link && !link.sheet) await new Promise(r => { link.onload = link.onerror = r })
        await Promise.all([...document.images].map(i => i.decode()))
        await document.fonts.ready
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
        return [...document.fonts].filter(f => f.status === 'loaded').length
      })()`,
    })
    if (needsFonts && !result.value) throw new Error('The web fonts did not load; check the network connection.')
    if (!needsFonts) await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
    const { data } = await send('Page.captureScreenshot', { format: 'png' })
    await writeFile(new URL(`.${file}`, PUBLIC), Buffer.from(data, 'base64'))
    console.log(file)
  }

  await mkdir(new URL('./og/', PUBLIC), { recursive: true })
  const portrait = `data:image/webp;base64,${await readFile(new URL('./images/portrait-720.webp', PUBLIC), 'base64')}`
  for (const page of SITE_PAGES) await shoot(shareHtml(page, portrait), W, H, shareImage(page.path), true)

  const svg = await readFile(new URL('./favicon.svg', PUBLIC), 'utf8')
  await shoot(iconHtml(svg, 48, false), 48, 48, '/favicon-48.png', false)
  await shoot(iconHtml(svg, 180, true), 180, 180, '/apple-touch-icon.png', false)
  ws.close()
} finally {
  chrome.removeAllListeners('exit')
  const closed = new Promise(resolve => chrome.once('exit', resolve))
  if (chrome.exitCode === null && chrome.kill()) await closed
  await rm(profile, { recursive: true, force: true, maxRetries: 5 })
}
