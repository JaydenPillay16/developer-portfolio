import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'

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
      const mode=['home','about','education','contact'].includes(target.id) ? 'clouds' : 'panel'
      const land=()=>{
        if(location.hash!==link.hash)history.pushState(null,'',link.hash)
        target.scrollIntoView({behavior:'instant',block:'start'})
        if(event.detail===0){
          target.tabIndex=-1
          target.focus({preventScroll:true})
        }
      }
      if(Math.abs(bounds.top-document.querySelector('header')!.offsetHeight)<4){
        land()
        return
      }
      root.dataset.crossing=mode
      root.dataset.direction=bounds.top<0 ? 'up' : 'down'
      const transition=document.startViewTransition(land)
      running=transition
      const finish=()=>{
        if(running!==transition)return
        running=undefined
        delete root.dataset.crossing
        delete root.dataset.direction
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
export function useLens(header:RefObject<HTMLElement|null>,active:string){
  const lens=useRef<HTMLSpanElement>(null)
  useLayoutEffect(()=>{
    const bar=header.current!
    const marker=lens.current!
    const item=bar.querySelector<HTMLElement>('nav [aria-current]')!
    function align(){
      if(!item.offsetWidth)return
      marker.style.width=item.offsetWidth+'px'
      marker.style.transform='translateX('+item.offsetLeft+'px)'
    }
    const size=new ResizeObserver(align)
    size.observe(bar)
    size.observe(item)
    align()
    return ()=>size.disconnect()
  },[active,header])
  return lens
}

export function useInitialSection() {
  useEffect(() => {
    if (location.hash) {
      const section = document.getElementById(location.hash.slice(1))
      void document.fonts.ready.then(() => {
        if (section && location.hash === "#" + section.id) section.scrollIntoView({behavior:"instant"})
      })
    }
  }, [])
}
