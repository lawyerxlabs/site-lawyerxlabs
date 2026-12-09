import { chromium } from '@playwright/test'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { PRODUCT_STORIES } from '../../src/lib/productStories.ts'

const root = resolve(import.meta.dirname, '../..')
const output = resolve(root, 'media/social/app-screenshots')
const escape = text => text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const data = async path => `data:image/png;base64,${(await readFile(path)).toString('base64')}`
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage({ deviceScaleFactor: 1 })
const records = []
try {
  for (const story of Object.values(PRODUCT_STORIES)) {
    const note = story.slug === 'lawlibrarymcp' ? 'Proposed workflow illustration · Fictional material' : story.slug === 'legalx' ? 'Actual app capture · Research preparation; no completed response shown' : story.slug === 'draftsperson' ? 'Beta · Actual DraftXSpace preview · Fictional notes' : 'Actual app capture · Synthetic demonstration'
    for (const [format, height] of [['square', 1080], ['portrait', 1350]]) {
      const shots = story.slug === 'aliaser' ? [story.shots[1], story.shots[2]] : format === 'portrait' && story.slug === 'legalx' ? [story.shots[0], story.shots[2]] : [story.shots[story.slug === 'linchpin' || story.slug === 'draftsperson' ? 2 : story.slug === 'lawlibrarymcp' ? 1 : 0]]
      const figures = await Promise.all(shots.map(async shot => `<figure><img src="${await data(resolve(root, 'public/product-media', story.slug, shot.file))}" alt="${escape(shot.caption)}"><figcaption>${escape(shot.caption)}</figcaption></figure>`))
      await page.setViewportSize({ width: 1080, height })
      await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>${escape(story.name)} — ${format}</title><style>
        *{box-sizing:border-box}html,body{margin:0;width:1080px;height:${height}px}body{background:#f7f5f0;color:#1a3a5c;font-family:Arial,sans-serif;padding:44px;display:flex;flex-direction:column;gap:22px}header{display:flex;justify-content:space-between;align-items:center;font-size:21px}header strong{font-size:25px}h1{font-size:48px;line-height:1.1;margin:0 0 10px;font-family:Georgia,serif;font-weight:500}h2{font-size:24px;font-weight:400;margin:0}main{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:20px}figure{margin:0;min-height:0;display:flex;flex-direction:column;gap:12px}figure img{width:100%;height:auto;max-height:${shots.length === 1 ? height - 340 : story.slug === 'aliaser' ? 400 : 500}px;object-fit:contain;display:block;border:1px solid #d6dce1;background:#fff;border-radius:8px}figcaption{font-size:19px;line-height:1.4;color:#33495e}footer{font-size:18px;line-height:1.4;border-top:1px solid #c9d2da;padding-top:18px}footer p{margin:0}footer .limit{margin-top:8px;font-size:16px}</style>
        <header><strong>LawyerLabs</strong><span>lawyerxlabs.com</span></header><section><h1>${escape(story.name)}</h1><h2>${escape(story.category)}</h2></section><main>${figures.join('')}</main><footer><p>${escape(note)}</p>${story.slug === 'aliaser' ? '<p class="limit">Email replaced; fictional name remained. Review all output before sharing.</p>' : ''}</footer></html>`)
      await page.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())))
      assert(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth), `${story.slug} ${format} overflows`)
      assert(await page.evaluate(() => [...document.querySelectorAll('figure')].every(figure => figure.getBoundingClientRect().bottom < document.querySelector('footer').getBoundingClientRect().top)), `${story.slug} ${format} caption overlaps footer`)
      const file = `${story.slug}-${format}.png`
      await page.screenshot({ path: resolve(output, file) })
      records.push({ product: story.name, format, width: 1080, height, file, sources: shots.map(shot => shot.file), note })
    }
  }
} finally { await browser.close() }
await writeFile(resolve(output, 'manifest.json'), JSON.stringify(records, null, 2) + '\n')
await writeFile(resolve(output, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>LawyerLabs app screenshots</title><style>body{font:16px/1.6 Arial;background:#f7f5f0;color:#1a3a5c;max-width:1100px;margin:40px auto;padding:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px}img{width:100%;height:auto}a{color:inherit}</style><h1>App screenshots for social media</h1><p>Actual synthetic app captures, framed for square (1080×1080) and portrait (1080×1350) posts. LawLibraryMCP is a labelled proposed illustration.</p><div class="grid">${records.map(item => `<article><h2>${escape(item.product)} · ${item.format}</h2><a href="${item.file}" download><img src="${item.file}" alt="${escape(item.product)} ${item.format}"><br>Download PNG</a></article>`).join('')}</div></html>`)
console.log(`Saved ${records.length} images to ${output}`)
