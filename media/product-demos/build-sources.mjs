import { PRODUCT_STORIES } from '../../src/lib/productStories.ts'
import { mkdir, readFile, writeFile, copyFile, readdir } from 'node:fs/promises'
import { resolve, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const suite = dirname(fileURLToPath(import.meta.url))
const repo = resolve(suite, '../..')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const font = join(repo, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')
const ledger = []
for (const [id, story] of Object.entries(PRODUCT_STORIES)) {
 const project = id === 'linchpin' ? suite : join(suite,id)
 await mkdir(join(project,'assets/fonts'),{recursive:true});await mkdir(join(project,'compositions'),{recursive:true})
 await copyFile(font,join(project,'assets/fonts/geist.woff2'))
 if (project!==suite) await copyFile(join(suite,'assets/gsap.min.js'),join(project,'assets/gsap.min.js'))
 for(const shot of story.shots) await copyFile(join(repo,'public/product-media',id,shot.file),join(project,'assets',shot.file))
 const badge = id==='lawlibrarymcp' ? 'Proposed service · Fictional workflow illustration' : id==='legalx' ? 'Research preparation · Completed response not demonstrated' : id==='draftsperson' ? 'Beta · Actual shared-preview capture · Fictional notes' : 'Actual demo capture · Synthetic material'
 const shotOrder=[0,0,1,2,2]
 const srcs=story.beats.map((beat,i)=>{
  const shot=story.shots[shotOrder[i]]
  const html=`<!doctype html><html lang="en" data-composition-id="shot-${i}" data-composition-duration="7"><body><template>
<style>@font-face{font-family:Geist;src:url('assets/fonts/geist.woff2')}#root{position:relative;width:1920px;height:1080px;background:#ffffff;color:#1c2833;font-family:Geist;overflow:hidden}*{box-sizing:border-box}.content{position:absolute;inset:0}.headline{position:absolute;left:96px;top:64px;margin:0;width:1728px;font-size:56px;font-weight:650;line-height:1.16;letter-spacing:-1.3px}.screen{position:absolute;left:96px;top:216px;width:1728px;height:650px;overflow:hidden;border:1px solid #d6c8a8;border-radius:12px;background:#f4f6f8}.screen-image{display:block;width:100%;height:100%;object-fit:${(id==='linchpin'||id==='draftsperson')?'cover':'contain'};object-position:${(id==='linchpin'||id==='draftsperson')?'top':'center'}}.caption{position:absolute;left:96px;top:896px;width:1728px;margin:0;font-size:30px;line-height:1.35;color:#394653}.badge{position:absolute;left:96px;bottom:42px;margin:0;font-size:28px;line-height:1.3;color:#1a3a5c}.brand{position:absolute;right:96px;bottom:42px;font-size:28px;font-weight:700;color:#1a3a5c}</style>
<div id="root" data-composition-id="shot-${i}" data-duration="7"><div id="content-${i}" class="clip" data-start="0" data-duration="7" data-track-index="0"><div class="content" data-hold><h1 class="headline" id="headline-${i}">${escape(beat)}</h1><div class="screen" data-layout-allow-overflow><img class="screen-image" src="assets/${shot.file}" alt="${escape(shot.caption)}" /></div><p class="caption">${escape(shot.caption)}</p><p class="badge">${escape(badge)}</p>${i===4?'<span class="brand">LawyerLabs</span>':''}</div></div></div>
<script>const tl=gsap.timeline({paused:true});tl.fromTo('.screen-image',{scale:1},{scale:1.035,duration:1.1,ease:'power2.out'},1.2);tl.fromTo('.caption',{opacity:0},{opacity:1,duration:0.25},0.35);window.__timelines['shot-${i}']=tl;</script>
</template></body></html>`
  return {i,html,shot:shot.file,beat}
 })
 for(const shot of srcs)await writeFile(join(project,'compositions',`shot-${shot.i}.html`),shot.html)
 const hosts=srcs.map(({i})=>`<div id="scene-${i}" class="clip" data-composition-id="shot-${i}" data-composition-src="compositions/shot-${i}.html" data-start="${i*7}" data-duration="7" data-track-index="${i}" data-track-kind="graphics"></div>`).join('\n')
 await writeFile(join(project,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1920, height=1080"><title>${escape(story.name)} — LawyerLabs walkthrough</title><script src="assets/gsap.min.js"></script><style>html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#fff}#root{position:relative;width:1920px;height:1080px}.clip{position:absolute;inset:0}</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="35" data-width="1920" data-height="1080" data-fps="30">${hosts}</div><script>window.__timelines=window.__timelines||{};window.__timelines['main']=gsap.timeline({paused:true});</script></body></html>`)
 await writeFile(join(project,'SPEC.md'),`# ${story.name} walkthrough\n\nGOAL: Show one bounded product workflow and invite the next action.\nOUTPUT: HyperFrames, 1920 x 1080, 30 fps.\nTIME: 35 seconds, 1050 frames; five 7-second scenes.\nLOOK: White #ffffff, ink #1c2833, one navy accent #1a3a5c; local Geist variable font, headings 56px, captions30px, evidence badge28px. Screens occupy1728x650px.\nMOTION: Hard scene cuts; one1.1-second screen settle/close-up using power2.out; static reading holds.\nSOUND: Muted website walkthrough. No narration or music; all meaning is in on-screen text and the page transcript.\nOBJECTS: Actual captured screens except the explicitly labelled LawLibraryMCP proposed workflow.\nSHOTS:\n${srcs.map(s=>`${s.i*210}-${(s.i+1)*210-1}: ${s.beat} — ${s.shot}`).join('\n')}\nBANNED: invented UI, fabricated legal results, fake cursor interactions, unmeasured speed claims, decorative glows, tiny centred screenshots, claims of production readiness.\nQA: Check3.5,10.5,17.5,24.5,31.5 seconds; screenshot and title readable, evidence badge visible.\n\nSource: ${story.evidence}\n`)
 await writeFile(join(project,'STORYBOARD.md'),`# ${story.name}\n\n${story.problem}\n\n${srcs.map(s=>`- ${s.i*7}–${(s.i+1)*7}s: ${s.beat}\n  Screen: ${s.shot}`).join('\n')}\n\n${story.evidence}\n\nAlternatives considered: a narrated tour and a simulated cursor tutorial. Selected a muted, source-led worked example for website embedding; no simulated interactions or invented outputs.\n`)
 ledger.push({id,name:story.name,project:project.slice(repo.length+1),duration:35,fps:30,sound:'muted website demonstration',evidence:story.evidence,shots:story.shots.map(s=>({path:`public/product-media/${id}/${s.file}`,caption:s.caption,kind:id==='lawlibrarymcp'?'proposed illustration':'actual product capture'}))})
}
await writeFile(join(suite,'asset-ledger.json'),JSON.stringify(ledger,null,2)+'\n')
console.log('Built five editable 35-second source projects from 15 labelled visuals.')
