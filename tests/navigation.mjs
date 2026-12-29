import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { mkdirSync } from 'node:fs'

const out='tests/results.local/glass/'
mkdirSync(out,{recursive:true})
const app=await preview({preview:{host:'127.0.0.1',port:5278},logLevel:'silent'})
const url=app.resolvedUrls.local[0]
const browser=await chromium.launch({channel:'msedge'})
const errors=[]
try {
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  page.setDefaultTimeout(8000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await page.evaluate(()=>document.fonts.ready)
  const link=id=>page.locator('nav a[href="#'+id+'"]')
  const centre=async id=>{
    const box=await link(id).boundingBox()
    return [box.x+box.width/2,box.y+box.height/2]
  }
  const checkLens=async id=>{
    await page.waitForFunction(id=>{
      const item=document.querySelector('nav [aria-current]')
      if(item?.hash!=='#'+id || document.documentElement.dataset.crossing)return false
      const active=item.getBoundingClientRect()
      const lens=document.querySelector('.lens').getBoundingClientRect()
      return Math.abs(active.x-lens.x)<1.5 && Math.abs(active.width-lens.width)<1.5
    },id)
  }
  await checkLens('home')
  const map=page.locator('#bar-glass feImage')
  await page.waitForSelector('#bar-glass feImage[href]',{state:'attached'})
  await map.evaluate(el=>{
    window.mapWrites=0
    new MutationObserver(()=>window.mapWrites++).observe(el,{attributeFilter:['href']})
  })
  await page.locator('.nav').screenshot({path:out+'desktop.png'})
  // Freeze the reveal long enough to check its origin and interrupt it.
  const pause=await page.addStyleTag({content:'[data-crossing]::view-transition-new(root){animation-play-state:paused!important}'})
  const origin=await centre('education')
  await link('education').click()
  await page.waitForFunction(()=>document.getAnimations().some(a=>a.animationName==='smoke-reveal'))
  const point=await page.evaluate(()=>['x','y'].map(axis=>
    parseFloat(document.documentElement.style.getPropertyValue('--plume-'+axis))))
  assert(point.every((value,i)=>Math.abs(value-origin[i])<2),'The reveal should start at the click')
  await page.evaluate(()=>window.dispatchEvent(new WheelEvent('wheel')))
  await checkLens('education')
  await pause.evaluate(el=>el.remove())
  assert.equal(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--plume-radius')),'')
  assert(await page.locator('.qualification').evaluateAll(items=>items.length===2 &&
    items.every(el=>Math.abs(el.getBoundingClientRect().left-el.parentElement.getBoundingClientRect().left)<1)))
  for(const [position,active] of [[.48,'certifications'],[.07,'contact'],[.48,'certifications']]){
    await page.locator('#contact').evaluate((el,ratio)=>scrollBy({
      top:el.getBoundingClientRect().top-innerHeight*ratio,behavior:'instant'
    }),position)
    await checkLens(active)
  }
  await link('home').click()
  await checkLens('home')
  const press=async (id,to)=>{
    await page.mouse.move(...await centre(id))
    await page.mouse.down()
    await page.mouse.move(...await centre(to),{steps:7})
    assert(await page.locator('nav.dragging').count())
  }
  await press('home','experience')
  await page.mouse.up()
  await checkLens('experience')
  assert.equal(new URL(page.url()).hash,'#experience')
  await press('experience','education')
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await checkLens('experience')
  await press('experience','projects')
  await page.mouse.move(450,250)
  await page.mouse.up()
  await checkLens('experience')
  assert.equal(new URL(page.url()).hash,'#experience')
  await link('certifications').focus()
  await page.evaluate(()=>{
    window.keyboardTransition=false
    new MutationObserver(()=>{window.keyboardTransition=true}).observe(document.documentElement,
      {attributes:true,attributeFilter:['data-crossing']})
  })
  await page.keyboard.press('Enter')
  await checkLens('certifications')
  assert.equal(await page.evaluate(()=>window.keyboardTransition),false,'Keyboard navigation should skip the scene transition')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'certifications')
  assert.equal(await page.evaluate(()=>window.mapWrites),0,'Lens movement regenerated the refraction map')
  await page.locator('.nav').screenshot({path:out+'light.png'})
  for(const width of [1131,1200,1280,1600,1920]){
    await page.setViewportSize({width,height:830})
    // Reflow can move the preceding section back into view at the same scroll offset.
    const visible=await page.evaluate(()=>Array.from(document.querySelectorAll('nav a'))
      .findLast(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.35).hash.slice(1))
    await checkLens(visible)
    assert(await page.locator('.nav').evaluate(bar=>{
      const menu=bar.querySelector('nav').getBoundingClientRect()
      return menu.left>bar.querySelector('.wordmark').getBoundingClientRect().right &&
        menu.right<bar.querySelector('.cv').getBoundingClientRect().left &&
        bar.scrollWidth<=bar.clientWidth+1
    }),'Controls overlap at '+width)
  }
  await page.locator('#skills').evaluate(el=>el.scrollIntoView({behavior:'instant'}))
  await checkLens('skills')
  await page.waitForFunction(()=>{
    const rail=document.querySelector('.project-rail')
    return rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1
  })
  await page.locator('#skills summary').first().focus()
  await page.keyboard.press('Shift+Tab')
  await page.waitForFunction(()=>{
    const item=document.activeElement
    const box=item.getBoundingClientRect()
    return item.matches('[role=tabpanel]') && item.contains(document.elementFromPoint(box.x+5,box.y+5))
  })
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.waitForFunction(()=>!document.querySelector('.glass-surface').style.getPropertyValue('--refraction'))
  await link('skills').click()
  await checkLens('skills')
  console.log('Desktop drag, cancellation, keyboard, resizing and reduced motion passed')
  await page.close()

  const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  mobile.setDefaultTimeout(8000)
  mobile.on('pageerror',e=>errors.push(e.message))
  await mobile.goto(url+'#education')
  const toggle=mobile.locator('.toggle')
  const menu=mobile.locator('nav')
  await mobile.waitForSelector('header[data-section="Education"]')
  await mobile.waitForFunction(()=>{
    const section=document.querySelector('#education')
    const expected=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      +parseFloat(getComputedStyle(section).scrollMarginTop)
    return Math.abs(section.getBoundingClientRect().top-expected)<1
  })
  await toggle.tap()
  await menu.waitFor({state:'visible'})
  await mobile.waitForTimeout(330)
  await mobile.screenshot({path:out+'menu.jpg',quality:94})
  await mobile.keyboard.press('Escape')
  await menu.waitFor({state:'hidden'})
  assert(await toggle.evaluate(el=>document.activeElement===el))
  const cdp=await mobile.context().newCDPSession(mobile)
  await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-transparency',value:'reduce'}]})
  await toggle.tap()
  await mobile.waitForFunction(()=>['.glass-surface','nav.open'].every(selector=>{
    const el=document.querySelector(selector)
    return el && getComputedStyle(el).backdropFilter==='none'
  }))
  await mobile.touchscreen.tap(120,736)
  await menu.waitFor({state:'hidden'})
  await cdp.detach()
  await toggle.tap()
  await mobile.setViewportSize({width:844,height:390})
  await mobile.waitForFunction(()=>getComputedStyle(document.querySelector('nav')).gridTemplateColumns.split(' ').length===2)
  await mobile.locator('nav a[href="#contact"]').tap()
  await mobile.waitForFunction(()=>location.hash==='#contact' && !document.documentElement.dataset.crossing)
  await menu.waitFor({state:'hidden'})
  await toggle.tap()
  await mobile.setViewportSize({width:1180,height:820})
  await mobile.waitForSelector('nav:not(.open) .lens')
  await mobile.setViewportSize({width:390,height:844})
  await menu.waitFor({state:'hidden'})
  assert.equal(await toggle.getAttribute('aria-expanded'),'false')
  console.log('Phone menu dismissal, focus, orientation and breakpoint reset passed')
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  await app.close()
}
