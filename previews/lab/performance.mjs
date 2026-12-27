import {preview} from 'vite'
import {chromium} from 'playwright-core'
import {mkdirSync,statSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const name=process.argv[2]||'current'
mkdirSync('previews/lab/shots.local',{recursive:true})
const app=await preview({preview:{port:5261,host:'127.0.0.1'},logLevel:'silent'})
const browser=await chromium.launch({channel:'msedge',headless:true})
const results=[]
try{
 for(const [width,height] of [[1440,900],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:width<800,hasTouch:width<800})
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
  await cdp.send('Performance.enable')
  const assets=new Map()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message.slice(0,180)))
  page.on('response',r=>{
    const path=decodeURIComponent(new URL(r.url()).pathname)
    if(!path.startsWith('/') || path.startsWith('/@'))return
    if(r.status()>=400)errors.push(path)
    if(r.status()<300)assets.set(path,statSync('dist'+(path==='/'?'/index.html':path)).size)
  })
  await page.addInitScript(()=>{
    window.layout=0
    new PerformanceObserver(ls=>ls.getEntries().forEach(e=>{if(!e.hadRecentInput)window.layout+=e.value})).observe({type:'layout-shift',buffered:true})
  })
  const sum=()=>Array.from(assets.values()).reduce((a,b)=>a+b,0)
  await page.goto(app.resolvedUrls.local[0])
  await page.waitForSelector('#home')
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(2200)
  const start=sum()
  const metric=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
  const go=async id=>{await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await page.waitForTimeout(350)}
  await go('projects')
  const before=await metric()
  for(const i of [1,2,0]){
    await page.locator('.clients button').nth(i).click()
    await page.waitForTimeout(850)
  }
  const after=await metric()
  for(const id of ['skills','experience','education','certifications','contact'])await go(id)
  await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
  await page.waitForTimeout(1800)
  const measures=await page.evaluate(()=>({videos:document.querySelectorAll('video').length,layout:window.layout,overflow:document.documentElement.scrollWidth>innerWidth}))
  const data={width,start,full:sum(),projectScriptMs:Math.round((after.ScriptDuration-before.ScriptDuration)*1000),...measures,errors}
  console.log(JSON.stringify(data))
  results.push({...data,assets:Object.fromEntries(assets)})
  assert(!measures.overflow)
  assert.deepEqual(errors,[])
  await page.close()
 }
 writeFileSync('previews/lab/shots.local/'+name+'.json',JSON.stringify(results,null,2))
}finally{await browser.close();app.httpServer.close()}
