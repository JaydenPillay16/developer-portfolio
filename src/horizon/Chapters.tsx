import {useEffect, useRef, useState} from 'react'
import {Layers, MapPin, Minus, Plus, X, ZoomIn} from 'lucide-react'
import {experiences, issuers, education, skillGroups} from './record'
import city from './dusk.avif'
import citySmall from './dusk-small.avif'
import stack from './stack.svg'

export function Skills(){
  const [active,setActive]=useState(0)
  const group=skillGroups[active]
  return <section id="skills">
    <div className="wrap split">
      <div className="atlas">
        <h2>Skills</h2>
        <div className="skill-stack" aria-hidden="true" data-group={group?.id}>
          <img width="640" height="460" src={stack} alt="" loading="lazy" decoding="async"/>
          <div className="etching" key={group?.id}>{group?.icon ?? <Layers/>}</div>
        </div>
      </div>
      <div className="skill-list">{skillGroups.map((g,i)=>
        <details key={g.id} name="skill-groups" open={active===i}
          onToggle={event=>{
            const item=event.currentTarget
            if(!item.open){
              setActive(current=>current===i ? -1 : current)
              return
            }
            if(i===active)return
            setActive(i)
            // A preceding disclosure can collapse above the tapped heading.
            if(matchMedia('(max-width:800px)').matches &&
              item.getBoundingClientRect().top<document.querySelector('header')!.offsetHeight)
              item.scrollIntoView({block:'start',behavior:'instant'})
          }}>
          <summary>{g.title}{active===i ? <Minus aria-hidden/> : <Plus aria-hidden/>}</summary>
          <p>{g.description}</p>
          <ul>{g.skills.map(skill=><li key={skill.name}><span aria-hidden>{skill.icon}</span>{skill.name}</li>)}</ul>
        </details>
      )}</div>
    </div>
  </section>
}

export function Timeline(){
  const list=useRef<HTMLOListElement>(null)
  useEffect(()=>{
    const items=list.current!
    const pins=Array.from(items.querySelectorAll<HTMLElement>('.pin'))
    const track=items.querySelector<HTMLElement>('.track')!
    const fill=track.firstElementChild as HTMLElement
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0,visible=false
    let stops:number[]=[]
    function measure(){
      const start=pins[0].getBoundingClientRect().top
      stops=pins.map(pin=>pin.getBoundingClientRect().top-start)
      track.style.height=stops.at(-1)+'px'
      request()
    }
    function update(){
      frame=0
      const {height,top}=track.getBoundingClientRect()
      const distance=innerHeight*.57-top
      const t=Math.max(0,Math.min(1,distance/Math.max(height,1)))
      const current=Math.max(0,stops.findLastIndex(stop=>stop<=distance))
      fill.style.transform='scaleY('+(reduced.matches ? 1 : t)+')'
      pins.forEach((pin,i)=>{
        pin.classList.toggle('lit',reduced.matches||i<=current)
        pin.classList.toggle('active',visible&&!reduced.matches&&i===current)
      })
    }
    function request(){if(!frame)frame=requestAnimationFrame(update)}
    const observer=new ResizeObserver(measure)
    // Measure only near the skyline. ResizeObserver supplies the initial size
    // after layout, including when following a direct link to Experience.
    const visibility=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      if(visible){
        observer.observe(items)
        window.addEventListener('resize',request)
        window.addEventListener('scroll',request,{passive:true})
      }else{
        observer.disconnect()
        window.removeEventListener('resize',request)
        window.removeEventListener('scroll',request)
        pins.forEach(pin=>pin.classList.remove('active'))
      }
    },{rootMargin:'160px 0px'})
    visibility.observe(items)
    reduced.addEventListener('change',request)
    return ()=>{
      window.removeEventListener('scroll',request)
      window.removeEventListener('resize',request)
      reduced.removeEventListener('change',request)
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
    }
  },[])
  return <section id="experience" aria-labelledby="career">
    <picture className="city" aria-hidden="true">
      <source media="(max-width: 800px)" srcSet={citySmall} width="1250" height="626"/>
      <img src={city} width="1680" height="840" alt="" loading="lazy" decoding="async"/>
    </picture>
    <div className="wrap split history">
      <div className="employer">
        <h2 id="career">Experience</h2>
        <img alt="NTT DATA" src="/images/companies/ntt-data.svg" width="160" height="33" loading="lazy"/>
      </div>
      <ol ref={list}>
        {experiences.map((job,i)=><li key={job.role}>
          {i===0&&<span className="track" aria-hidden><span/></span>}
          <span className="pin" aria-hidden/>
          <div className="milestone">
            <div className="period">{job.period}</div>
            <h3>{job.role}</h3>
            <p>{job.description}</p>
            <ul>{job.technologies.map(tech=><li key={tech}>{tech}</li>)}</ul>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}

export function Education(){
  return <section id="education">
    <div className="daybreak" aria-hidden="true">
      <div className="mist"/>
      <div className="billow"/>
    </div>
    <div className="wrap">
      <h2>Education</h2>
      <div className="schools">{education.map(entry=>
        <div className="study" key={entry.institution}>
          <div className="school-id">
            <img src={entry.logo} alt="" width="84" height="84" loading="lazy"/>
            <div><span>{entry.from} – {entry.to}</span><strong>{entry.institution}</strong></div>
          </div>
          <h3>{entry.qualification}</h3>
          <p><MapPin size={17} aria-hidden/>{entry.location}</p>
        </div>
      )}</div>
    </div>
  </section>
}

type Badge=typeof issuers[number]['credentials'][number]
export function Credentials(){
  const modal=useRef<HTMLDialogElement>(null)
  const [selection,select]=useState<{issuer:string,id:string,badge:Badge}>()
  useEffect(()=>{if(selection)modal.current?.showModal()},[selection])
  return <section id="certifications" className="certs">
    <div className="wrap">
      <h2>Certifications</h2>
      {issuers.map(g=><div className="issuer" role="group" key={g.id} aria-labelledby={g.id+'-heading'}>
        <h3 id={g.id+'-heading'}><img src={g.logo} alt="" className={g.id} loading="lazy"/>{g.name}</h3>
        <ul>{g.credentials.map(c=><li key={c.name}>
          <button aria-haspopup="dialog" onClick={()=>{select({issuer:g.name,id:g.id,badge:c})}}>
            <img className={g.id} src={c.image} alt="" loading="lazy" width="120" height="120"/>
            <span>{c.name}</span>
            <ZoomIn aria-hidden size={17}/>
          </button>
        </li>)}</ul>
      </div>)}
    </div>
    <dialog ref={modal} aria-labelledby="credential-title" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <div className="badge-view">
        <button className="close" aria-label="Close badge" onClick={()=>modal.current?.close()}><X/></button>
        {selection&&<>
          <img className={selection.id} src={selection.badge.image} alt="" width="230" height="230"/>
          <p>{selection.issuer}</p>
          <h3 id="credential-title">{selection.badge.name}</h3>
          <p>{selection.badge.category}</p>
        </>}
      </div>
    </dialog>
  </section>
}
