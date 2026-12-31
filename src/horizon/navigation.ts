import { useEffect, useLayoutEffect, useRef } from 'react'

// The links remain real hash links. Only a plain same-page click needs a cut.
export function useSectionTransitions(){
  useEffect(()=>{
    if(!document.startViewTransition)return
    const root=document.documentElement
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let running:ViewTransition | undefined
    const skip=()=>running?.skipTransition()
    function navigate(event:MouseEvent){
      if(event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || reduced.matches)return
      if(!(event.target instanceof Element))return
      const link=event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if(!link || link.classList.contains('skip'))return
      const target=document.getElementById(link.hash.slice(1))
      if(!target)return
      event.preventDefault()
      skip()
      const bounds=target.getBoundingClientRect()
      const land=()=>{
        // pushState doesn't set :target. Resolve distant heights before the cut.
        document.querySelector('main')!.classList.add('navigated')
        if(location.hash!==link.hash)history.pushState(null,'',link.hash)
        target.scrollIntoView({behavior:'instant',block:'start'})
        if(event.detail===0){
          target.tabIndex=-1
          target.focus({preventScroll:true})
        }
      }
      if(!event.detail || Math.abs(bounds.top-document.querySelector('header')!.offsetHeight)<4){
        land()
        return
      }
      // The solid core of the plume reaches 60% of the mask's radius.
      const {clientX:x,clientY:y}=event
      const reach=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))/.6
      root.style.setProperty('--plume-x',x+'px')
      root.style.setProperty('--plume-y',y+'px')
      root.style.setProperty('--plume-radius',reach+'px')
      root.dataset.crossing='smoke'
      const transition=document.startViewTransition(land)
      running=transition
      const finish=()=>{
        if(running!==transition)return
        running=undefined
        delete root.dataset.crossing
        root.style.removeProperty('--plume-x')
        root.style.removeProperty('--plume-y')
        root.style.removeProperty('--plume-radius')
      }
      transition.finished.then(finish,finish)
    }
    document.addEventListener('click',navigate)
    window.addEventListener('wheel',skip,{passive:true})
    window.addEventListener('touchmove',skip,{passive:true})
    window.addEventListener('keydown',skip)
    window.addEventListener('popstate',skip)
    return ()=>{
      skip()
      document.removeEventListener('click',navigate)
      window.removeEventListener('wheel',skip)
      window.removeEventListener('touchmove',skip)
      window.removeEventListener('keydown',skip)
      window.removeEventListener('popstate',skip)
    }
  },[])
}

// Match the glass lens to the actual glyph widths, including after font loading.
export function useLens(active:string){
  const lens=useRef<HTMLSpanElement>(null)
  const align=useRef<()=>void>(undefined)
  useLayoutEffect(()=>{
    const marker=lens.current!
    const nav=marker.parentElement!
    const current=()=>nav.querySelector<HTMLElement>('[aria-current]')!
    const links=Array.from(nav.querySelectorAll('a'))
    function start(e:PointerEvent,link:HTMLAnchorElement){
      const bounds=nav.getBoundingClientRect()
      const width=link.offsetWidth
      const choices=links.map(el=>({el,center:el.offsetLeft+el.offsetWidth/2}))
      return {id:e.pointerId,x:e.clientX,link,bounds,width,choices}
    }
    let press:ReturnType<typeof start>|undefined
    // Null cancels the captured click if the pointer is released outside the bar.
    let dropped:HTMLAnchorElement|null|undefined
    function place(link:HTMLElement,left=link.offsetLeft){
      marker.style.width=link.offsetWidth+'px'
      marker.style.translate=left+'px'
    }
    function positionLens(){
      if(!press && marker.offsetHeight)place(current())
    }
    function down(e:PointerEvent){
      if(press)return
      dropped=undefined
      if(!marker.offsetHeight || !e.isPrimary || e.button!==0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey)return
      const link=(e.target as Element).closest('a')
      if(!link)return
      press=start(e,link)
      link.setPointerCapture(e.pointerId)
      nav.classList.add('pressed')
      place(link)
    }
    function move(e:PointerEvent){
      if(!press || e.pointerId!==press.id || (Math.abs(e.clientX-press.x)<5 && !dropped))return
      // Read geometry once on press. Dragging only writes the lens translation.
      const {bounds,width,choices}=press
      const x=e.clientX-bounds.left
      const position=Math.max(0,Math.min(x-width/2,bounds.width-width))
      dropped=choices.reduce((a,b)=>Math.abs(a.center-x)<Math.abs(b.center-x)?a:b).el
      nav.classList.add('dragging')
      marker.style.translate=position+'px'
    }
    function reset(destination:HTMLElement){
      press=undefined
      nav.classList.remove('pressed','dragging')
      place(destination)
    }
    function cancel(){
      if(!press)return
      dropped=null
      reset(current())
    }
    function release(e:PointerEvent){
      if(press?.id!==e.pointerId)return
      const {top,bottom,left,right}=press.bounds
      if(e.type!=='pointerup' || e.clientY<top-10 || e.clientY>bottom+10 ||
        e.clientX<left-10 || e.clientX>right+10)return cancel()
      reset(dropped??press.link)
    }
    // Pointer capture sends the click to the original anchor after a drag.
    function select(e:MouseEvent){
      const link=dropped
      dropped=undefined
      if(link===undefined || !e.detail || e.target===link)return
      e.preventDefault()
      e.stopPropagation()
      link?.dispatchEvent(new MouseEvent('click',{
        bubbles:true,cancelable:true,detail:e.detail,clientX:e.clientX,clientY:e.clientY
      }))
    }
    const listeners=new AbortController()
    const options={signal:listeners.signal}
    nav.addEventListener('pointerdown',down,options)
    nav.addEventListener('pointermove',move,options)
    nav.addEventListener('pointerup',release,options)
    nav.addEventListener('pointercancel',release,options)
    nav.addEventListener('lostpointercapture',release,options)
    window.addEventListener('blur',cancel,options)
    window.addEventListener('keydown',e=>{if(e.key==='Escape')cancel()},options)
    nav.addEventListener('dragstart',e=>{if(press)e.preventDefault()},options)
    nav.addEventListener('click',select,{...options,capture:true})
    // Wait for the first layout before reading the lens or link dimensions.
    const size=new ResizeObserver(()=>{
      align.current=positionLens
      positionLens()
    })
    size.observe(nav)
    links.forEach(link=>size.observe(link))
    return ()=>{
      align.current=undefined
      listeners.abort()
      nav.classList.remove('pressed','dragging')
      size.disconnect()
    }
  },[])
  useLayoutEffect(()=>align.current?.(),[active])
  return lens
}

export function useInitialSection() {
  useEffect(() => {
    const hash=location.hash
    if(!hash)return
    const section=document.getElementById(hash.slice(1))
    if(!section)return
    // Let the first resize observers settle the gallery height after fonts
    // load, before aligning a deep link with the fixed navigation.
    let frame=0
    let cancelled=false
    void document.fonts.ready.then(()=>{
      if(cancelled)return
      frame=requestAnimationFrame(()=>{
        if(location.hash===hash)section.scrollIntoView({behavior:'instant'})
      })
    })
    return ()=>{cancelled=true;cancelAnimationFrame(frame)}
  }, [])
}
