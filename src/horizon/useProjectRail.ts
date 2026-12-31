import {useCallback, useLayoutEffect, useRef, useState} from 'react'

export function useProjectRail(count:number){
  const section=useRef<HTMLElement>(null)
  const rail=useRef<HTMLDivElement>(null)
  const indicator=useRef<HTMLSpanElement>(null)
  const manual=useRef(false)
  const [index,setIndex]=useState(0)

  const select=useCallback((i:number,behavior:ScrollBehavior='auto',direct=true)=>{
    const track=rail.current!
    manual.current=direct
    track.scrollTo({left:(track.scrollWidth-track.clientWidth)*i/(count-1),behavior})
  },[count])

  useLayoutEffect(()=>{
    const root=section.current!
    const frame=root.querySelector<HTMLElement>('.projects')!
    const line=indicator.current!
    const track=rail.current!
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let step=0,stop=0,visible=false
    let settle=0

    // Each stop leaves a complete, readable slide in view. Native scroll snap
    // handles the horizontal motion, including trackpads and touch momentum.
    function advance(event?:Event){
      if(!step || !visible)return
      // A tab can be selected before the entry or resize observer fires.
      if(!event && manual.current)return
      const position=-root.getBoundingClientRect().top/step
      const next=Math.max(0,Math.min(count-1,Math.round(position)))
      if(event && stop===next)return
      clearTimeout(settle)
      stop=next
      // Re-entering from a distant anchor should show a settled slide.
      select(next,event?'auto':'instant',false)
    }
    function measure(){
      const height=frame.offsetHeight
      const next=height<=innerHeight+1&&!reduced.matches ? Math.round(height*.78) : 0
      if(next===step)return
      step=next
      root.style.setProperty('--travel',step*(count-1)+'px')
      if(visible)advance()
    }
    function direct(){manual.current=true}
    function wheel(event:WheelEvent){if(event.deltaX || event.shiftKey)direct()}
    function sync(){
      const travel=track.scrollWidth-track.clientWidth
      if(travel<=0)return
      const offset=track.scrollLeft/travel
      const progress=Math.max(0,Math.min(1,offset))*(count-1)
      setIndex(Math.round(progress))
      line.style.transform='translateX('+progress*100+'%)'
      clearTimeout(settle)
      // Only a deliberate horizontal choice can reposition the sticky span.
      // A delayed scroll event from the previous slide must never rewind it.
      if(!manual.current)return
      settle=window.setTimeout(()=>{
        if(!manual.current || !step || !visible)return
        const y=-root.getBoundingClientRect().top
        const next=Math.round(progress)
        if(Math.abs(progress-next)>.005)return
        manual.current=false
        if(y< -1 || y>step*(count-1)+1 || next===stop)return
        stop=next
        window.scrollBy({top:stop*step-y,behavior:'instant'})
      },120)
    }
    // For a deep link the browser needs the rail's scroll distance before
    // positioning the anchor. Ordinary visits can wait for the first resize.
    if(location.hash)measure()
    const size=new ResizeObserver(measure)
    size.observe(frame)
    const visibility=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      if(visible){
        window.addEventListener('scroll',advance,{passive:true})
        advance()
      }else {
        manual.current=false
        window.removeEventListener('scroll',advance)
      }
    })
    visibility.observe(root)
    reduced.addEventListener('change',measure)
    window.addEventListener('resize',measure)
    track.addEventListener('pointerdown',direct)
    track.addEventListener('wheel',wheel,{passive:true})
    track.addEventListener('keydown',direct)
    track.addEventListener('scroll',sync,{passive:true})
    return ()=>{
      clearTimeout(settle)
      size.disconnect()
      visibility.disconnect()
      reduced.removeEventListener('change',measure)
      window.removeEventListener('resize',measure)
      window.removeEventListener('scroll',advance)
      track.removeEventListener('pointerdown',direct)
      track.removeEventListener('wheel',wheel)
      track.removeEventListener('keydown',direct)
      track.removeEventListener('scroll',sync)
    }
  },[count,select])
  return {section,rail,indicator,index,select}
}
