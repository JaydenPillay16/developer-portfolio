import {useEffect, useRef, useState} from 'react'

// Native grouped disclosures work before hydration. Keep the Skills
// illustration in sync with the expanded row.
export function useExplorer(name:string){
  const [active,select]=useState(0)
  const pending=useRef<number | undefined>(undefined)
  function cancel(){
    clearTimeout(pending.current)
    pending.current=undefined
  }
  useEffect(()=>cancel,[])
  function row(i:number){
    return {
      name,
      open:active===i,
      // Require actual mouse movement. Expanding a row can slide another
      // heading under a stationary pointer, which must not start a new switch.
      onPointerMove({currentTarget:item,pointerType,buttons}:React.PointerEvent<HTMLDetailsElement>){
        if(item.open || pending.current!==undefined || buttons || pointerType!=='mouse')return
        if(!matchMedia('(any-hover:hover) and (any-pointer:fine)').matches)return
        pending.current=window.setTimeout(()=>{
          pending.current=undefined
          if(item.matches(':hover') && !item.open)select(i)
        },150)
      },
      onPointerLeave:cancel,
      onPointerDown:cancel,
      onKeyDown:cancel,
      onToggle({currentTarget:item}:React.ToggleEvent<HTMLDetailsElement>){
        if(!item.open){
          select(prev=>prev===i ? -1 : prev)
          return
        }
        if(active===i)return
        select(i)
        // Closing an earlier row can put the tapped heading behind the nav.
        if(item.getBoundingClientRect().top < document.querySelector('header')!.offsetHeight)
          item.scrollIntoView({block:'start',behavior:'instant'})
      }
    }
  }
  return {active,row}
}
