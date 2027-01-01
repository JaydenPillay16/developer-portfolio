import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {preview} from 'vite'

const out='tests/results.local/mobile/'
mkdirSync(out,{recursive:true})
const server=await preview({preview:{host:'127.0.0.1',port:5264},logLevel:'silent'})
const url=server.resolvedUrls.local[0]
const browser=await chromium.launch({channel:'msedge',headless:true})
const errors=[]
try {
  const desktop=await browser.newPage({viewport:{width:1440,height:900}})
  await desktop.goto(url)
  await desktop.waitForSelector('#home')
  const logos=desktop.getByRole('link',{name:'Jayden Pillay, home'})
  assert.equal(await logos.count(),2)
  await logos.first().hover()
  const trace=logos.first().locator('.overpass-light')
  assert.equal(await trace.evaluate(el=>getComputedStyle(el).animationName),'bridge-trace')
  await desktop.emulateMedia({reducedMotion:'reduce'})
  assert.equal(await trace.evaluate(el=>getComputedStyle(el).animationName),'none')
  await desktop.emulateMedia({reducedMotion:'no-preference'})
  const cursors=await desktop.evaluate(()=>['body','nav a','#contact-email','.issuer button'].map(selector=>
    getComputedStyle(document.querySelector(selector)).cursor))
  assert(cursors[0].includes('svg+xml') && cursors[1].includes('svg+xml'))
  assert.notEqual(cursors[0],cursors[1])
  assert.equal(cursors[1],cursors[3])
  assert.equal(cursors[2],'text')
  const cases=desktop.locator('#projects [role=tab]')
  await desktop.locator('#projects').evaluate(el=>el.scrollIntoView({behavior:'instant'}))
  await cases.first().focus()
  await desktop.keyboard.press('ArrowRight')
  await desktop.waitForSelector('.project-scene[data-scene="records"]')
  assert(await cases.nth(1).evaluate(el=>el===document.activeElement))
  await desktop.keyboard.press('End')
  await desktop.waitForSelector('.project-scene[data-scene="quality"]')
  await desktop.keyboard.press('Home')
  await desktop.waitForSelector('.project-scene[data-scene="voice"]')
  // Re-enter and select within the same frame, before the visibility callback.
  await desktop.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
  await desktop.waitForTimeout(200)
  await cases.first().evaluate(tab=>{
    tab.closest('#projects').scrollIntoView({behavior:'instant'})
    tab.focus({preventScroll:true})
    tab.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}))
  })
  await desktop.waitForSelector('.project-scene[data-scene="records"]')
  await desktop.waitForTimeout(200)
  assert.equal(await cases.nth(1).getAttribute('aria-selected'),'true')
  const cloud=desktop.locator('#skills summary').first()
  await cloud.focus()
  await desktop.keyboard.press('Enter')
  await desktop.waitForSelector('.skill-stack:not([data-group])')
  await desktop.keyboard.press('Space')
  await desktop.waitForSelector('.skill-stack[data-group="cloud"]')
  await desktop.locator('#skills').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  const rows=desktop.locator('#skills details')
  for(const index of [1,0]){
    await rows.nth(index).locator('summary').hover()
    await desktop.waitForFunction(i=>document.querySelectorAll('#skills details')[i].open,index)
    await desktop.waitForTimeout(600)
    assert.equal(await rows.nth(index).evaluate(el=>el.open),true,'The hovered skill should stay open after layout settles')
    assert.equal(await desktop.locator('.skill-stack').getAttribute('data-group'),index?'programming':'cloud')
  }
  await desktop.locator('.pin').first().evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
  await desktop.waitForSelector('.pin.active')
  assert.equal(await desktop.locator('.pin.active').count(),1)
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
    // With reduced motion, native anchor navigation changes the hash before
    // the scroll listener has updated the header in the next render.
    await page.locator('header[data-section="Projects"]').waitFor()
    assert.equal(await page.locator('.location').textContent(),'Projects')
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const title=page.locator('#projects h2')
    assert(await title.evaluate(el=>el.clientHeight<=parseFloat(getComputedStyle(el).lineHeight)+1),'Projects should fit on one line')
    await page.locator('.project-scene img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
    await shot('projects')
    if([320,390,844].includes(width)){
      const go=async id=>{
        await page.locator('#'+id).evaluate(el=>el.scrollIntoView({behavior:'instant'}))
        await page.waitForTimeout(260)
        await shot(id)
      }
      await go('about')
      await go('skills')
      const stack=page.locator('.skill-stack')
      await stack.locator('img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
      assert.equal(await stack.getAttribute('data-group'),'cloud')
      const groups=['cloud','programming','automation','devops']
      const counts=[5,8,4,5]
      for(const index of [1,2,3,0]){
        const heading=page.locator('#skills summary').nth(index)
        // Keep the tap clear of the fixed header as the previous panel collapses.
        await heading.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
        await heading.tap()
        await page.waitForFunction(i=>document.querySelectorAll('#skills details')[i].open,index)
        await page.waitForTimeout(350)
        assert.equal(await page.locator('#skills details[open]').count(),1)
        assert.equal(await page.locator('#skills details[open] li').count(),counts[index])
        assert.equal(await stack.getAttribute('data-group'),groups[index])
        assert.equal(await stack.locator('.etching svg').count(),1)
        assert(await page.locator('#skills details[open] li').evaluateAll(items=>items.every(el=>el.scrollWidth<=el.clientWidth+1)))
      }
      await go('experience')
      for(let i=0;i<4;i++){
        // scrollIntoView also centers within the header's scroll padding on short screens.
        await page.locator('.pin').nth(i).evaluate(el=>scrollBy({
          top:el.getBoundingClientRect().top-innerHeight*.44,behavior:'instant'
        }))
        await page.waitForTimeout(130)
        assert.equal(await page.locator('.pin.active').count(),width===320?0:1)
        if(width!==320)assert(await page.locator('.pin').nth(i).evaluate(el=>getComputedStyle(el,'::after').animationName==='signal'))
      }
      await go('education')
      await go('certifications')
      const badges=page.locator('.issuer button')
      assert.equal(await badges.count(),7)
      for(const index of [0,2,6]){
        const badge=badges.nth(index)
        await badge.tap()
        await page.waitForSelector('dialog[open]')
        await page.locator('dialog img').evaluate(el=>el.decode())
        await page.waitForTimeout(300)
        assert.equal(await page.locator('#credential-title').textContent(),await badge.textContent())
        assert(await page.locator('.close').evaluate(el=>{
          const rect=el.getBoundingClientRect()
          return rect.top>=0&&rect.bottom<=innerHeight&&rect.right<=innerWidth
        }))
        if(index===6)await shot('badge')
        await page.locator('.close').tap()
        assert.equal(await page.locator('dialog[open]').count(),0)
      }
      await go('contact')
      const inputs=page.locator('#contact input,#contact textarea')
      assert(await inputs.evaluateAll(nodes=>nodes.every(el=>parseFloat(getComputedStyle(el).fontSize)>=16)))
      await page.locator('.p-form button').tap()
      assert.equal(await page.locator('[aria-invalid=true]').count(),3)
      assert.equal(await page.evaluate(()=>document.activeElement.id),'contact-name')
      let sent=0
      await page.route('**/*emailjs.com/**',route=>{
        sent++
        return route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},status:sent===1?429:200,contentType:'text/plain',body:sent===1?'retry':'OK'})
      })
      await page.fill('#contact-name','Portfolio check')
      await page.fill('#contact-email','preview@example.com')
      await page.fill('#contact-message','This is a local test only.')
      await page.locator('.p-form button').tap()
      await page.getByRole('button',{name:'Try again'}).waitFor()
      assert.equal(await page.inputValue('#contact-message'),'This is a local test only.')
      await page.locator('.p-form button').tap()
      await page.locator('.p-form button:disabled[aria-busy=false]').waitFor()
      assert.equal(sent,2)
      assert(await inputs.evaluateAll(fields=>fields.every(field=>!field.value)))
      await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
      await page.locator('.panorama img').evaluate(img=>img.decode())
      await shot('footer')
      await page.locator(width===390?'footer .wordmark':'footer .top').tap()
      await page.waitForFunction(()=>scrollY<2 && !document.documentElement.dataset.crossing)
      await go('projects')
      await page.waitForFunction(()=>document.querySelector('.project-rail').scrollLeft===0)
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.projection img')).opacity==='1')
      await shot('projects')
      for(const [index,scene] of [[1,'records'],[2,'quality'],[0,'voice']]){
        const project=page.locator('#work-'+index)
        await page.locator('#client-'+index).tap()
        await page.waitForSelector('.project-scene[data-scene="'+scene+'"]')
        await page.waitForFunction(i=>{
          const rail=document.querySelector('.project-rail')
          return Math.abs(rail.children[i].getBoundingClientRect().left-rail.getBoundingClientRect().left)<1
        },index)
        assert.equal(await page.getByRole('tabpanel').count(),1)
        assert.equal(await project.locator('li span > *').count(),index===0?6:4)
        assert(await project.locator('li').evaluateAll(items=>items.every(el=>el.scrollWidth<=el.clientWidth+1)))
        assert(await project.evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('header').getBoundingClientRect().bottom-1))
      }
      const cdp=await page.context().newCDPSession(page)
      await page.locator('.project-scene').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
      const swipe=async (a,b)=>{
        const rect=await page.locator('.project-scene').boundingBox()
        const y=Math.min(height-12,rect.y+rect.height/2)
        for(const [type,x] of [['touchStart',rect.x+rect.width*a],['touchMove',rect.x+rect.width*b],['touchEnd',null]])
          await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]})
      }
      await swipe(.72,.25)
      await page.waitForSelector('#client-1[aria-selected=true]')
      await swipe(.25,.72)
      await page.waitForSelector('#client-0[aria-selected=true]')
      await cdp.detach()
    }
    console.log(width,'checked')
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  await server.close()
}
