import {useCallback, useLayoutEffect, useRef, useState} from 'react'

export function useProjectRail(count:number){
  const section=useRef<HTMLElement>(null)
  const rail=useRef<HTMLDivElement>(null)
  const [index,setIndex]=useState(0)

  const select=useCallback((i:number,behavior:ScrollBehavior='auto')=>{
    const track=rail.current!
    track.scrollTo({left:(track.scrollWidth-track.clientWidth)*i/(count-1),behavior})
  },[count])

  useLayoutEffect(()=>{
    const root=section.current!
    const frame=root.querySelector<HTMLElement>('.projects')!
    const track=rail.current!
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let step=0,stop=0,visible=false
    let settle=0

    // Each stop leaves a complete, readable slide in view. Native scroll snap
    // handles the horizontal motion, including trackpads and touch momentum.
    function advance(event?:Event){
      if(!step || !visible)return
      const position=-root.getBoundingClientRect().top/step
      const next=Math.max(0,Math.min(count-1,Math.round(position)))
      if(event && stop===next)return
      stop=next
      // Re-entering from a distant anchor should show a settled slide.
      select(next,event?'auto':'instant')
    }
    function measure(){
      const height=frame.offsetHeight
      const next=height<=innerHeight+1&&!reduced.matches ? Math.round(height*.78) : 0
      if(next===step)return
      step=next
      root.style.setProperty('--travel',step*(count-1)+'px')
      if(visible)advance()
    }
    function sync(){
      const offset=track.scrollLeft/(track.scrollWidth-track.clientWidth)
      const progress=Math.max(0,Math.min(1,offset))*(count-1)
      setIndex(Math.round(progress))
      frame.style.setProperty('--progress',progress.toString())
      clearTimeout(settle)
      // A direct swipe or tab choice can skip stops. Align the page only
      // inside the sticky span, where doing so never moves the frame.
      settle=window.setTimeout(()=>{
        if(!step || !visible)return
        const y=-root.getBoundingClientRect().top
        const next=Math.round(progress)
        if(y< -1 || y>step*(count-1)+1 || next===stop)return
        stop=next
        window.scrollBy({top:stop*step-y,behavior:'instant'})
      },120)
    }
    const size=new ResizeObserver(measure)
    size.observe(frame)
    const visibility=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      if(visible){
        window.addEventListener('scroll',advance,{passive:true})
        advance()
      }else window.removeEventListener('scroll',advance)
    })
    visibility.observe(root)
    reduced.addEventListener('change',measure)
    window.addEventListener('resize',measure)
    track.addEventListener('scroll',sync,{passive:true})
    measure()
    return ()=>{
      clearTimeout(settle)
      size.disconnect()
      visibility.disconnect()
      reduced.removeEventListener('change',measure)
      window.removeEventListener('resize',measure)
      window.removeEventListener('scroll',advance)
      track.removeEventListener('scroll',sync)
    }
  },[count,select])
  return {section,rail,index,select}
}
