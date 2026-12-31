import {preview} from 'vite'
import {chromium} from 'playwright-core'
import {mkdirSync,statSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const name=process.argv[2]||'current'
mkdirSync('tests/results.local',{recursive:true})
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
  const portrait=await page.locator('.portrait img').evaluate(img=>({
    file:new URL(img.currentSrc).pathname,
    preloads:document.head.querySelectorAll('link[as=image][imagesrcset]').length,
    requests:performance.getEntriesByType('resource').filter(r=>r.name.includes('portrait-')).length
  }))
  assert.deepEqual(portrait,{
    file:width<=800?'/images/portrait-840.webp':'/images/hero-portrait-cutout.webp',
    preloads:1,requests:1
  },'The responsive preload and portrait must select the same single file')
  const initialScripts=[...assets].filter(([path])=>path.endsWith('.js'))
  const scriptBytes=initialScripts.reduce((sum,[,bytes])=>sum+bytes,0)
  assert(scriptBytes>0 && scriptBytes<90000,'Check the production renderer and initial script size')
  assert.deepEqual([...assets.keys()].filter(path=>path.endsWith('.woff2')).sort(),
    ['/fonts/archivo-core.woff2','/fonts/dm-sans-core.woff2'])
  const metric=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
  const go=async id=>{await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await page.waitForTimeout(350)}
  await go('projects')
  const travel=await page.locator('#projects').evaluate(el=>el.offsetHeight-el.querySelector('.projects').offsetHeight)
  assert(travel>height,'Projects should have room to move horizontally')
  for(const i of [1,2,1,0]){
    await page.locator('#projects').evaluate((el,y)=>{
      scrollBy({top:el.getBoundingClientRect().top+y,behavior:'instant'})
    },travel*i/2)
    await page.waitForFunction(i=>{
      const rail=document.querySelector('.project-rail')
      const panel=rail.children[i]
      return panel.getAttribute('aria-hidden')==='false' &&
        Math.abs(panel.getBoundingClientRect().left-rail.getBoundingClientRect().left)<1
    },i,{timeout:3500})
    const distance=await page.locator('#projects').evaluate(el=>-el.getBoundingClientRect().top)
    assert(Math.abs(distance-travel*i/2)<1,'A previous horizontal slide must not rewind the page')
    assert(await page.locator('.projects').evaluate(el=>Math.abs(el.getBoundingClientRect().top)<1))
    const lights=await page.locator('.project-light').evaluate(el=>
      ['::before','::after'].map(layer=>Number(getComputedStyle(el,layer).opacity)))
    assert.deepEqual(lights,[Number(i>=1),Number(i===2)],'Project lighting lost sync with the rail')
  }
  const stack=progress=>page.locator('#skills').evaluate(async (skills,p)=>{
    scrollBy({top:skills.getBoundingClientRect().top-innerHeight*(1-p),behavior:'instant'})
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const projects=document.querySelector('.projects')
    const box=projects.getBoundingClientRect()
    return {scale:box.width/innerWidth,opacity:Number(getComputedStyle(projects).opacity),
      centre:(box.top+box.bottom)/2,front:document.elementFromPoint(innerWidth/2,innerHeight*.75)?.closest('section')?.id}
  },progress)
  const half=await stack(.5)
  assert(Math.abs(half.scale-.95)<.002 && Math.abs(half.centre-height/2)<1 && half.front==='skills',
    'Skills should cover the centred, receding gallery')
  assert((await stack(.8)).opacity<half.opacity && half.opacity<1)
  assert.deepEqual(await stack(.5),half,'The stack should follow reverse scrolling')
  await go('projects')
  await page.waitForSelector('#client-0[aria-selected=true]')
  const before=await metric()
  for(const i of [1,2,0]){
    await page.locator('#client-'+i).click()
    await page.waitForSelector('#client-'+i+'[aria-selected=true]')
    await page.waitForTimeout(850)
  }
  const after=await metric()
  for(const id of ['skills','experience','education','certifications','contact'])await go(id)
  await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
  await page.waitForTimeout(1800)
  const measures=await page.evaluate(()=>({videos:document.querySelectorAll('video').length,layout:window.layout,overflow:document.documentElement.scrollWidth>innerWidth}))
  const scenes=[...assets.keys()].filter(path=>path.endsWith('.avif'))
  const sceneryBytes=scenes.reduce((bytes,path)=>bytes+assets.get(path),0)
  const data={width,start,full:sum(),scriptBytes,sceneryBytes,projectScriptMs:Math.round((after.ScriptDuration-before.ScriptDuration)*1000),...measures,errors}
  console.log(JSON.stringify(data))
  results.push({...data,assets:Object.fromEntries(assets)})
  assert(!measures.overflow)
  assert.deepEqual(errors,[])
  // Stay inside the previous six-image payload on each profile.
  assert(sceneryBytes<=(width<=800?76456:207308),'Scenery exceeded its byte budget')
  assert.equal(scenes.length,5,'The two parallax clouds should share a single download')
  const stackRequests=await page.evaluate(()=>performance.getEntriesByType('resource')
    .filter(r=>r.name.includes('/assets/stack-') && r.transferSize>0))
  assert.equal(stackRequests.length,1,'The three Skills layers should share one download')
  for(const name of ['ridge','mist','dawn','dusk','afterglow']){
    const files=scenes.filter(path=>path.startsWith('/assets/'+name+'-'))
    assert.equal(files.length,1,name+' must load once')
    if(name==='dawn')assert.equal(files[0].includes('dawn-wide-'),width>800,files[0])
    else assert.equal(/-(small|864)-/.test(files[0]),width<=800,files[0])
  }
  const landscape=await page.evaluate(()=>{
    const layer=pseudo=>getComputedStyle(document.querySelector('.cloud'),pseudo).backgroundImage
    const ridge=getComputedStyle(document.querySelector('.sky'),'::before')
    return {
      ridgeRatio:parseFloat(ridge.width)/parseFloat(ridge.height),
      sharedCloud:layer('::before')===layer('::after') && layer('::before')!=='none',
      photos:[...document.querySelectorAll('.city img,.panorama img')].map(img=>img.naturalWidth)
    }
  })
  assert(Math.abs(landscape.ridgeRatio-2)<.01,'Avoid stretching the hero ridge')
  assert(landscape.sharedCloud)
  assert.deepEqual(landscape.photos,width<=800?[1250,1296]:[1774,2172])
  const about=await page.locator('.about-scene').evaluate(el=>{
    const cloud=getComputedStyle(el,'::before')
    return {width:parseFloat(cloud.width),height:parseFloat(cloud.height),overlay:getComputedStyle(el,'::after').content}
  })
  assert.equal(about.overlay,'none','An overlapping cloud can leave a hard edge across About')
  if(width>800){
    assert(about.width<=1774,'Avoid enlarging the desktop cloud beyond its native width')
    assert(Math.abs(about.width-2*about.height)<1,'Preserve the source aspect ratio')
  }
  // Check the real rendered transforms instead of just checking for CSS support.
  const depths=()=>page.evaluate(()=>{
    const y=(selector,pseudo)=>{
      const t=getComputedStyle(document.querySelector(selector),pseudo).transform
      return t==='none'?0:new DOMMatrixReadOnly(t).m42
    }
    return [y('.sky','::before'),y('.cloud','::before'),y('.cloud','::after')]
  })
  await page.evaluate(()=>scrollTo({top:innerHeight*.3,behavior:'instant'}))
  await page.waitForTimeout(300)
  const [ridge,high,low]=await depths()
  assert(ridge>0 && low<high && high<0,'Expected independent foreground and ridge motion')
  const portraitScale=()=>page.locator('.portrait').evaluate(el=>{
    const transform=getComputedStyle(el).transform
    return transform==='none'?1:new DOMMatrixReadOnly(transform).a
  })
  assert(await portraitScale()>1,'The portrait should move forward as the title parts')
  // Sample the same scroll positions in both directions. Use the stationary
  // section for positioning rather than the moving element itself.
  const cue=(anchor,position,selector,pseudo=null)=>page.locator(anchor).evaluate(async (section,args)=>{
    scrollBy({top:section.getBoundingClientRect().top-innerHeight*args.position,behavior:'instant'})
    const el=section.querySelector(args.selector)
    // Large jumps can reactivate a content-visibility:auto chapter. Wait
    // for layout to resume before sampling the next scroll timeline frame.
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    for(let i=0;i<30;i++){
      await frame()
      if(el.checkVisibility({contentVisibilityAuto:true}))break
    }
    await frame()
    await frame()
    const style=getComputedStyle(el,args.pseudo)
    const y=style.transform==='none'?0:new DOMMatrixReadOnly(style.transform).m42
    return {opacity:Number(style.opacity),stroke:parseFloat(style.strokeDashoffset),y}
  },{position,selector,pseudo})
  const crest=position=>cue('#projects',position,'.crest-light')
  const leading=await crest(.72)
  assert((await crest(.35)).stroke<leading.stroke,'The highlight should follow the contour')
  assert.deepEqual(await crest(.72),leading)
  const lane=position=>cue('#experience',position,'.headlights path')
  const arriving=await lane(.28)
  assert((await lane(-.28)).stroke<arriving.stroke,'Traffic must follow the visible stretch of road')
  assert.deepEqual(await lane(.28),arriving)
  assert((await cue('#certifications',.74,'.engraving use')).opacity<
    (await cue('#certifications',.28,'.engraving use')).opacity,'The engraving should unfold')
  const reveal=async (selector,position)=>page.locator(selector).first().evaluate(async (el,y)=>{
    const boundary=el.closest('.milestone,#about,.skill-stack,.issuer li,.panorama')
    scrollBy({top:boundary.getBoundingClientRect().top-innerHeight*y,behavior:'instant'})
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const style=getComputedStyle(el)
    const matrix=new DOMMatrixReadOnly(style.transform==='none'?undefined:style.transform)
    return [matrix.a,Number(matrix.f.toFixed(3)),Number(style.opacity)]
  },position)
  const scale=await reveal('.statement',width>800?.68:.52)
  assert(scale[0]>.8 && scale[0]<1,'The introduction should scale with scroll')
  const dawnScale=()=>page.locator('.about-scene').evaluate(el=>getComputedStyle(el,'::before').scale)
  const zoom=Number(await dawnScale())
  assert(zoom>.62 && zoom<1,'The sunrise should be partway through the zoom in the built CSS')
  assert.deepEqual(await reveal('.statement',0),[1,0,1])
  assert.equal(await dawnScale(),'1')
  // Both sides of the boundary use About's position, even on a phone
  // where the sky is in flow and the copy starts below it.
  const crossing=async position=>{
    await reveal('.statement',position)
    return page.locator('.opening').evaluate(el=>['::before','::after'].map(pseudo=>{
      const style=getComputedStyle(el,pseudo)
      const matrix=new DOMMatrixReadOnly(style.transform)
      return {opacity:Number(style.opacity),x:matrix.m41}
    }))
  }
  const startLight=await crossing(.98)
  const midLight=await crossing(.63)
  const endLight=await crossing(.12)
  for(const [i,layer] of midLight.entries()){
    assert(layer.opacity>.45 && startLight[i].opacity<.05 && endLight[i].opacity<.05,
      'The glow and mist should peak between the portrait and About')
    assert(startLight[i].x>layer.x && layer.x>endLight[i].x,'Light should travel towards the About sky')
  }
  assert.deepEqual(await crossing(.63),midLight,'The light and mist should retrace their path')
  const base=await reveal('.skill-stack>img',.72)
  const core=await reveal('.skill-stack>img+img',.72)
  const cover=await reveal('.glass-plate',.72)
  assert(base[1]>core[1] && core[1]>0 && cover[1]<0,'Skills layers should converge from both directions')
  assert.deepEqual(await reveal('.glass-plate',.35),[1,0,1])
  const role=await reveal('.milestone h3',.88)
  assert(role[1]>0 && role[2]>0 && role[2]<1,'The role should fade up as it enters')
  assert.deepEqual(await reveal('.milestone h3',.48),[1,0,1])
  // Sample the light as the crest crosses the viewport, then scrub backwards.
  const daybreak=progress=>page.locator('.daybreak').evaluate(async (sky,fraction)=>{
    const frame=sky.getBoundingClientRect()
    scrollBy({top:frame.top+frame.height*.34-innerHeight*(1-fraction),behavior:'instant'})
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const surface=sky.querySelector('.daybreak-arc')
    const arc=surface.getBoundingClientRect()
    const bank=sky.querySelector('.daybreak-bank').getBoundingClientRect()
    const top=sky.getBoundingClientRect().top
    return {
      ratio:bank.width/bank.height,
      crest:Math.round(arc.top-top),
      span:Math.round(arc.width),
      offset:Math.round(bank.top-top),
      light:Number(getComputedStyle(sky,'::before').opacity),
      rim:Number(getComputedStyle(surface,'::after').opacity),
      glow:Number(getComputedStyle(surface,'::before').opacity),
      clear:top>=document.querySelector('.history ol').getBoundingClientRect().bottom-1
    }
  },progress)
  const night=await daybreak(.05)
  const dawn=await daybreak(.3)
  const morning=await daybreak(.58)
  const daylight=await daybreak(.88)
  for(const layer of ['light','rim','glow']){
    assert(night[layer]<.2 && dawn[layer]>.2 && dawn[layer]<.8 && morning[layer]>.95 &&
      daylight[layer]<.8,`The ${layer} should build gradually and soften after the crest passes`)
  }
  assert(night.clear && Math.abs(night.ratio-2)<.01,'The bank should keep its shape and clear the last job')
  assert(morning.crest<night.crest && morning.span>night.span && night.span>width,
    'The glowing curve should rise and broaden across the full viewport')
  assert(morning.offset<night.offset && morning.light>night.light,'The clouds should rise as the light grows')
  assert.deepEqual(await daybreak(.3),dawn)
  assert.deepEqual(await daybreak(.05),night)
  await go('education')
  assert.equal(await page.locator('header').getAttribute('data-section'),'Education')
  assert(await page.locator('#education h2').evaluate(title=>
    title.getBoundingClientRect().top>document.querySelector('header').getBoundingClientRect().bottom))
  // Measure each column against its own cell. They share a row on desktop
  // but cross the viewport at different times on a phone.
  const school=async (i,y)=>page.locator('.study').nth(i).evaluate(async (cell,fraction)=>{
    scrollBy({top:cell.getBoundingClientRect().top-innerHeight*fraction,behavior:'instant'})
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const content=cell.querySelector('.qualification')
    return Math.round(content.getBoundingClientRect().left-cell.getBoundingClientRect().left)
  },y)
  for(const [i,direction] of [[0,-1],[1,1]]){
    const midway=await school(i,.88)
    assert(midway*direction>4,'Education should enter from opposite sides')
    assert.equal(await school(i,.54),0)
    assert.equal(await school(i,.88),midway,'Scrolling up should reverse the slide')
  }
  const badge=await reveal('.issuer button img',.9)
  assert(badge[0]<1,'The badge should turn as it enters')
  assert.deepEqual(await reveal('.issuer button img',.45),[1,0,1])
  const contactBank=()=>page.locator('#contact').evaluate(section=>{
    const bank=getComputedStyle(section,'::before')
    return {
      ratio:parseFloat(bank.width)/parseFloat(bank.height),
      drift:bank.transform==='none'?0:new DOMMatrixReadOnly(bank.transform).m42,
      top:section.querySelector('h2').getBoundingClientRect().top,
      header:document.querySelector('header').getBoundingClientRect().bottom
    }
  })
  const sun=position=>cue('#contact',position,'.sundown')
  const highSun=await sun(.56)
  const lowSun=await sun(.04)
  assert(lowSun.y>highSun.y,'The sun should sink as the clouds lift')
  assert.deepEqual(await sun(.56),highSun)
  await page.locator('#contact').evaluate(el=>scrollBy({
    top:el.getBoundingClientRect().top-innerHeight*.52,behavior:'instant'
  }))
  await page.waitForTimeout(180)
  const beforeContact=await contactBank()
  assert(Math.abs(beforeContact.ratio-2)<.01,'The contact clouds should retain their natural proportions')
  await go('contact')
  const landed=await contactBank()
  assert(landed.drift<beforeContact.drift && landed.top>landed.header,'Contact must land clear of the navigation')
  assert.equal(await page.locator('header').getAttribute('data-section'),'Contact')
  const stars=()=>page.locator('.panorama').evaluate(el=>{
    const t=getComputedStyle(el,'::before').transform
    return t==='none'?0:new DOMMatrixReadOnly(t).m42
  })
  const orbit=await reveal('.panorama img',.88)
  const flare=()=>page.locator('.panorama').evaluate(el=>Number(getComputedStyle(el,'::after').opacity))
  const incomingFlare=await flare()
  assert(orbit[0]>1 && orbit[1]>0 && orbit[2]<1 && (await stars())<0,'Earth and stars should move at different depths')
  await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
  await page.waitForFunction(()=>scrollY+innerHeight>=document.documentElement.scrollHeight-1)
  // Scroll position updates before the compositor samples the view timeline.
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  assert.equal(await stars(),0)
  assert(incomingFlare>await flare(),'The flare should soften above the footer')
  assert(await page.locator('.panorama img').evaluate(img=>{
    const box=img.getBoundingClientRect()
    return getComputedStyle(img).opacity==='1' && box.bottom<=document.querySelector('footer').getBoundingClientRect().top+1
  }),'The horizon should settle above the footer')
  assert.deepEqual(await reveal('.panorama img',.88),orbit,'The horizon should retrace its path on reverse scroll')
  await page.emulateMedia({reducedMotion:'reduce'})
  assert.equal(await portraitScale(),1)
  assert(await page.locator('.opening').evaluate(el=>
    ['::before','::after'].every(pseudo=>getComputedStyle(el,pseudo).content==='none')))
  assert.equal((await sun(.56)).y,0)
  assert(await page.locator('.headlights,.crest-light').evaluateAll(items=>
    items.every(el=>getComputedStyle(el).display==='none')))
  const still=await stack(.5)
  assert(still.scale===1 && still.opacity===1)
  assert(await page.locator('.project-light').evaluate(el=>!el.getAnimations({subtree:true}).length))
  assert.deepEqual(await daybreak(.76),await daybreak(.08))
  assert.equal((await contactBank()).drift,0)
  assert.equal(await stars(),0)
  assert.deepEqual(await reveal('.panorama img',.88),[1,0,1])
  assert.deepEqual(await reveal('.issuer button img',.9),[1,0,1])
  assert.deepEqual(await reveal('.glass-plate',.72),[1,0,1])
  for(const i of [0,1])assert.equal(await school(i,.88),0)
  await page.waitForFunction(()=>document.querySelector('#projects').offsetHeight===document.querySelector('.projects').offsetHeight)
  assert.deepEqual(await reveal('.milestone h3',.88),[1,0,1])
  assert.deepEqual(await reveal('.statement',.68),[1,0,1])
  assert.equal(await dawnScale(),'none')
  await page.evaluate(()=>scrollTo({top:innerHeight*.3,behavior:'instant'}))
  assert.deepEqual(await depths(),[0,0,0])
  const accent=await page.evaluate(async()=>{
    const faces=await document.fonts.load('450 16px DM','é')
    return faces.some(face=>face.status==='loaded')
  })
  assert(accent && assets.has('/fonts/dm-sans-latin-wght-normal.woff2'),'Accented text should load the full Latin face')
  assert(await page.locator('.nav .cv').evaluate(cv=>{
    const bar=cv.closest('.nav').getBoundingClientRect()
    const box=cv.getBoundingClientRect()
    return box.top>=bar.top && box.bottom<=bar.bottom
  }),'CV must remain in the bar with reduced motion')
  await page.close()
 }
 writeFileSync('tests/results.local/'+name+'.json',JSON.stringify(results,null,2))
}finally{await browser.close();app.httpServer.close()}
