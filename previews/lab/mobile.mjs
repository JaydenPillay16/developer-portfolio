import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {preview} from 'vite'

const out='previews/lab/shots.local/mobile/'
mkdirSync(out,{recursive:true})
const server=await preview({preview:{host:'127.0.0.1',port:5264},logLevel:'silent'})
const url=server.resolvedUrls.local[0]
const browser=await chromium.launch({channel:'msedge',headless:true})
const errors=[]
try {
  const desktop=await browser.newPage({viewport:{width:1440,height:900}})
  await desktop.goto(url)
  await desktop.waitForSelector('#home')
  const cursors=await desktop.evaluate(()=>['body','nav a','#contact-email','.issuer button'].map(selector=>
    getComputedStyle(document.querySelector(selector)).cursor))
  assert(cursors[0].includes('svg+xml') && cursors[1].includes('svg+xml'))
  assert.notEqual(cursors[0],cursors[1])
  assert.equal(cursors[1],cursors[3])
  assert.equal(cursors[2],'text')
  await desktop.close()
  for(const [width,height] of [[390,844],[320,568],[844,390],[430,932],[375,667],[667,375],[768,1024],[360,800]]){
    const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,
      reducedMotion:width===320?'reduce':'no-preference'})
    page.setDefaultTimeout(12000)
    page.on('pageerror',e=>errors.push(String(e).slice(0,160)))
    const shot=id=>page.screenshot({path:out+width+'-'+id+'.jpg',quality:93})
    await page.goto(url)
    await page.waitForSelector('#home')
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(720)
    await shot('home')
    await page.locator('.toggle').tap()
    await page.waitForTimeout(290)
    await shot('menu')
    assert(await page.locator('nav a').evaluateAll(nodes=>nodes.every((el,i)=>
      getComputedStyle(el,'::before').content===JSON.stringify(String(i+1).padStart(2,'0')))))
    assert(await page.locator('.location,.top').evaluateAll(nodes=>nodes.every(el=>
      getComputedStyle(el,'::before').content==='none')))
    const small=await page.locator('header a,header button,#home a').evaluateAll(nodes=>nodes.filter(el=>{
      const rect=el.getBoundingClientRect()
      return rect.width<43.9||rect.height<43.9||rect.right>innerWidth+1||rect.left<0
    }).map(el=>el.outerHTML.slice(0,80)))
    if(small.length)errors.push([width,small])
    await page.locator('nav a[href="#projects"]').tap()
    await page.waitForFunction(()=>location.hash==='#projects'&&!document.documentElement.dataset.crossing)
    assert.equal(await page.locator('.location').textContent(),'Projects')
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await shot('projects')
    console.log(width,'checked')
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  await server.close()
}
