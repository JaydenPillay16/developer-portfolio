import {useEffect, useRef, useState} from 'react'
import {Layers, MapPin, Minus, Plus, X, ZoomIn} from 'lucide-react'
import {experiences, issuers, education, skillGroups} from './record'
import {useExplorer} from './useExplorer'
import city from './dusk.avif'
import citySmall from './dusk-small.avif'
import stack from './stack.svg'

export function Skills(){
  const {active,row}=useExplorer('skill-groups')
  const group=skillGroups[active]
  return <section id="skills">
    <div className="wrap split">
      <div className="atlas">
        <h2>Skills</h2>
        <div className="skill-stack" aria-hidden="true" data-group={group?.id}>
          <img width="640" height="460" src={stack+'#base'} alt="" loading="lazy" decoding="async"/>
          <img width="640" height="460" src={stack+'#core'} alt="" loading="lazy" decoding="async"/>
          <div className="glass-plate">
            <img width="640" height="460" src={stack+'#cover'} alt="" loading="lazy" decoding="async"/>
            <div className="etching" key={group?.id}>{group?.icon ?? <Layers/>}</div>
          </div>
        </div>
      </div>
      <div className="explorer">{skillGroups.map((g,i)=>
        <details key={g.id} {...row(i)}>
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
    let frame=0,previous=-1
    let stops:number[]=[]
    function measure(){
      const positions=pins.map(pin=>pin.getBoundingClientRect().top)
      stops=positions.map(top=>top-positions[0])
      track.style.height=stops.at(-1)+'px'
      request()
    }
    function update(){
      frame=0
      const distance=innerHeight*.57-track.getBoundingClientRect().top
      const progress=distance/Math.max(stops.at(-1) ?? 0,1)
      const current=reduced.matches ? pins.length : Math.max(0,stops.findLastIndex(stop=>stop<=distance))
      fill.style.transform='scaleY('+(reduced.matches ? 1 : Math.max(0,Math.min(1,progress)))+')'
      if(current===previous)return
      previous=current
      pins.forEach((pin,i)=>{
        pin.classList.toggle('lit',i<=current)
        pin.classList.toggle('active',i===current)
      })
    }
    function request(){if(!frame)frame=requestAnimationFrame(update)}
    const observer=new ResizeObserver(measure)
    function stop(){
      observer.disconnect()
      window.removeEventListener('resize',request)
      window.removeEventListener('scroll',request)
      reduced.removeEventListener('change',request)
      cancelAnimationFrame(frame)
      frame=0
      pins[previous]?.classList.remove('active')
      previous=-1
    }
    const visibility=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        observer.observe(items)
        window.addEventListener('resize',request)
        window.addEventListener('scroll',request,{passive:true})
        reduced.addEventListener('change',request)
      }else stop()
    },{rootMargin:'160px 0px'})
    visibility.observe(items)
    return ()=>{
      stop()
      visibility.disconnect()
    }
  },[])
  return <section id="experience" aria-labelledby="career">
    <div className="city" aria-hidden="true">
      <div className="city-scene">
        <picture>
          <source media="(max-width: 800px)" srcSet={citySmall} width="1250" height="626"/>
          <img src={city} width="1774" height="887" alt="" loading="lazy" decoding="async"/>
        </picture>
        {/* The image and the road share a left-aligned 2:1 crop at every size. */}
        <svg className="headlights" viewBox="0 0 740 370" preserveAspectRatio="xMinYMid slice" fill="none">
          <path pathLength="1" d="M197 320 C122 304 89.5 296 89.5 285 S117 272 141 268"/>
          <path pathLength="1" d="M178 242 C201 246 238 249 237 254 C237 257 224 259 201 261"/>
        </svg>
      </div>
    </div>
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
      <div className="daybreak-arc">
        <div className="daybreak-bank"/>
      </div>
    </div>
    <div className="wrap">
      <h2>Education</h2>
      <div className="schools">{education.map(entry=>
        <div className="study" key={entry.institution}>
          <div className="qualification">
            <div className="school-id">
              <img src={entry.logo} alt="" width="84" height="84" loading="lazy"/>
              <div><span>{entry.from} – {entry.to}</span><strong>{entry.institution}</strong></div>
            </div>
            <h3>{entry.qualification}</h3>
            <p><MapPin size={17} aria-hidden/>{entry.location}</p>
          </div>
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
    <svg className="engraving" aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none">
      <use href="#relief"/>
      <use href="#relief"/>
    </svg>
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
