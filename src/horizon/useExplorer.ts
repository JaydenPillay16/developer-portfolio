import {useState} from 'react'

// Native grouped disclosures work before hydration. Keep the Skills
// illustration in sync with the expanded row.
export function useExplorer(name:string){
  const [active,select]=useState(0)
  function row(i:number){
    return {
      name,
      open:active===i,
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
