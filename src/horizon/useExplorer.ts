import {useState} from 'react'

// Native grouped disclosures work before hydration. Keep the illustration in
// sync with the last opened row, including when a swipe changes the selection.
export function useExplorer(name:string){
  const [selection,select]=useState({index:0,expanded:true})
  const {index,expanded}=selection
  function row(i:number){
    return {
      name,
      open:expanded && index===i,
      onToggle({currentTarget:item}:React.ToggleEvent<HTMLDetailsElement>){
        if(!item.open){
          select(prev=>prev.index===i && prev.expanded ? {...prev,expanded:false} : prev)
          return
        }
        if(index===i && expanded)return
        select({index:i,expanded:true})
        // Closing an earlier row can put the tapped heading behind the nav.
        if(item.getBoundingClientRect().top < document.querySelector('header')!.offsetHeight)
          item.scrollIntoView({block:'start',behavior:'instant'})
      }
    }
  }
  return {index,active:expanded ? index : -1,row,select}
}
