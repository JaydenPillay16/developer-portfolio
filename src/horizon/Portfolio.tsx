import { useEffect, useRef, useState } from 'react'
import { Timeline, Skills, Education, Credentials } from './Chapters'
import { Check, FileText, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { projects } from './record'
import { linkedin } from './delivery'
import { ContactForm } from './shared'
import sunset from './afterglow-1680.avif'
import sunsetSmall from './afterglow-864.avif'
import { useInitialSection, useLens, useSectionTransitions } from './navigation'
import { GlassFilter } from './GlassFilter'
import './horizon.css'
import './journey.css'
import './glass.css'
import './mobile.css'

const cv = "/Jayden-Pillay-CV.pdf"
const github = "https://github.com/JaydenPillay16"
const sections = ['Home','About','Projects','Skills','Experience','Education','Certifications','Contact']

function Overpass({onClick}:{onClick?:()=>void}){
  const bridge = "M22 12H119a23 23 0 0 1 0 46H111"
  return <a href="#home" className="wordmark" aria-label="Jayden Pillay, home" onClick={onClick}>
    <svg viewBox="0 0 154 103" width="45" height="30" fill="currentColor" aria-hidden="true">
      <path d="M0 60H26V66a11 11 0 0 0 22 0V30H74V66a37 37 0 0 1-74 0Z"/>
      <path d="M80 30H105V102H80Z"/>
      <g className="overpass-bridge" fill="none" stroke="currentColor" strokeWidth="24">
        <path d={bridge}/>
        <path className="overpass-light" d={bridge} pathLength="100"/>
      </g>
    </svg>
  </a>
}

function Links(){
  return <div className="social">
    <a href={github} aria-label="GitHub" title="GitHub"><FaGithub /></a>
    <a href={linkedin} aria-label="LinkedIn" title="LinkedIn"><FaLinkedinIn /></a>
  </div>
}

function DownloadCV(){
  const [started,setStarted]=useState(false)
  const timer=useRef<number|undefined>(undefined)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  function acknowledge(){
    setStarted(true)
    clearTimeout(timer.current)
    timer.current=window.setTimeout(()=>setStarted(false),2000)
  }
  return <a className="cv" aria-label="Download CV" href={cv} download="Jayden-Pillay-CV.pdf" onClick={acknowledge}>
    <span aria-live="polite">{started?'Downloading':'Download CV'}</span>
    <b aria-hidden="true" className="short-label">CV</b>
    {started?<Check aria-hidden size={17}/>:<FileText aria-hidden size={17}/>}
  </a>
}

function Navigation(){
  const [active,setActive] = useState('Home')
  const [open,setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const reflection = useRef<HTMLSpanElement>(null)
  const lens = useLens(header,active)
  useSectionTransitions()
  useEffect(()=>{
    const targets = sections.map(name=>document.getElementById(name.toLowerCase())!)
    let previous=''
    let offsets:number[]=[],bottom=0
    const update = ()=>{
      if(!offsets.length)return
      const y=scrollY
      const threshold=y+innerHeight*.35
      const current = offsets.findLastIndex(top=>top <= threshold)
      const next=y>=bottom ? 'Contact' : sections[Math.max(0,current)]
      if(next!==previous){
        previous=next
        setActive(next)
      }
    }
    const measure=()=>{
      offsets=targets.map(el=>el.getBoundingClientRect().top+scrollY)
      bottom=document.documentElement.scrollHeight-innerHeight-4
      update()
    }
    const observer=new ResizeObserver(measure)
    targets.forEach(el=>observer.observe(el))
    addEventListener('scroll',update,{passive:true})
    addEventListener('resize',measure)
    return ()=>{observer.disconnect();removeEventListener('scroll',update);removeEventListener('resize',measure)}
  },[])
  useEffect(()=>{
    if(!open)return
    const desktop=matchMedia('(min-width:1131px)')
    const close=()=>setOpen(false)
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){close();menu.current?.focus()}}
    const dismiss=(e:Event)=>{if(!header.current?.contains(e.target as Node))close()}
    desktop.addEventListener('change',close)
    addEventListener('keydown',key)
    addEventListener('pointerdown',dismiss)
    addEventListener('focusin',dismiss)
    return ()=>{
      desktop.removeEventListener('change',close)
      removeEventListener('keydown',key)
      removeEventListener('pointerdown',dismiss)
      removeEventListener('focusin',dismiss)
    }
  },[open])
  return <header ref={header} data-section={active}>
    <GlassFilter/>
    <div className="wrap nav" onPointerMove={event=>{
      if(event.pointerType!=='mouse' || !reflection.current)return
      const x=event.clientX-event.currentTarget.getBoundingClientRect().left
      reflection.current.style.transform=`translateX(${x}px)`
    }}>
      <span className="glass-surface" aria-hidden="true"><span ref={reflection}/></span>
      <Overpass onClick={()=>setOpen(false)}/>
      <span className="location">{active}</span>
      <DownloadCV/>
      <button className="toggle" aria-expanded={open} aria-controls="horizon-menu" aria-label={open?'Close menu':'Open menu'} ref={menu} onClick={()=>setOpen(!open)}/>
      <nav id="horizon-menu" aria-label="Portfolio sections" className={open?'open':''}>
        <span className="lens" ref={lens} aria-hidden="true"/>
        {sections.map((name,i)=><a key={name} data-index={String(i+1).padStart(2,'0')} aria-current={active===name?'location':undefined} href={'#'+name.toLowerCase()} onClick={()=>setOpen(false)}>{name}</a>)}
      </nav>
      <div className="reading-line" aria-hidden="true"/>
    </div>
  </header>
}

function Hero(){
  return <section id="home">
    <div className="distance" aria-hidden="true"><div className="sky"/></div>
    <div className="wrap stage">
      <h1><span><b>Jayden</b></span>{' '}<span><b>Pillay</b></span></h1>

      <div className="portrait"><img src="/images/hero-portrait-cutout.webp" alt="Jayden Pillay" width="1000" height="1075" fetchPriority="high"/></div>
    </div>
    <div className="cloud" aria-hidden="true"/>
    <div className="wrap ground">
      <div className="intro">
        <p><strong>Software Engineer</strong> I build cloud systems and automate workflows at NTT DATA.</p>
        <a href="#projects" className="button">View projects</a>
      </div>
      <div className="meta">
        <div className="place"><MapPin size={15} aria-hidden="true"/>Johannesburg, South Africa</div>
        <Links/>
      </div>
    </div>
  </section>
}

// Sample a profile only when selected, then reuse it on subsequent visits.
const profiles = new Map<number,string[]>()
function profile(index:number){
  const lines=Array.from({length:30},(_,i)=>{
    const f=i/29
    let d=''
    for(let k=0;k<=96;k++){
      const u=k/96,p=Math.PI*(u-.5)
      const wave=index===0 ? Math.sin(p*6+3*f)*Math.cos(p*1.7)
        : index===1 ? 1-2*Math.min(1,Math.abs(u-.48+.16*f)*3)
        : Math.cos(p*4-f*5)*Math.sin(p*1.7)
      const y=110+f*145-Math.cos(p)**2*(65+85*wave)
      d+=(k?'L':'M')+k*7.5+' '+y.toFixed(1)
    }
    return d
  })
  profiles.set(index,lines)
  return lines
}

function Terrain({index}:{index:number}){
  const drawing=useRef<SVGSVGElement>(null)
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    if(!('IntersectionObserver' in window)){
      const frame=requestAnimationFrame(()=>setReady(true))
      return ()=>cancelAnimationFrame(frame)
    }
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      setReady(true)
    },{rootMargin:'600px'})
    observer.observe(drawing.current!)
    return ()=>observer.disconnect()
  },[])
  // Keep the viewBox in the static HTML to reserve space for the paths.
  const lines=ready ? profiles.get(index)??profile(index) : []
  return <svg ref={drawing} className="terrain" aria-hidden viewBox="0 -40 720 320" fill="none" stroke="currentColor">
    <g key={index}>{lines.map((d,i)=><path d={d} key={i} opacity={.43+i*.019}/>)}</g>
  </svg>
}

// The last clouds of the opening scene pick up the linework of the project terrain.
function Contours(){
  return <svg className="contours" aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none">
    {Array.from({length:22},(_,i)=>{
      const y=i*4
      return <path key={i} pathLength="1" d={`M-12 ${95+y} C170 ${156+y},230 ${-77+y*2},450 ${48+y} S790 ${232-y},980 ${115-y*.4} S1310 ${20+y},1460 ${66+y}`}/>
    })}
  </svg>
}

function Projects(){
  const [current,set]=useState(0)
  const gesture=useRef<{x:number,y:number}|null>(null)
  const project=projects[current]
  return <section id="projects" className="projects">
    <Contours/>
    <div className="wrap">
      <h2>Selected projects</h2>
      <div className="work">
        <div className="clients" role="group" aria-label="Choose a project">
          {projects.map((p,i)=><button key={p.client} aria-pressed={current===i} aria-controls="case-study" onClick={()=>set(i)}>{p.client}</button>)}
        </div>
        <div className="case" onPointerDown={event=>{
          gesture.current=event.isPrimary && event.pointerType==='touch'
            ? {x:event.clientX,y:event.clientY} : null
        }} onPointerCancel={()=>{gesture.current=null}} onPointerUp={event=>{
          const start=gesture.current
          gesture.current=null
          if(!start || event.pointerType!=='touch')return
          const dx=event.clientX-start.x
          if(Math.abs(dx)<48 || Math.abs(dx)<1.6*Math.abs(event.clientY-start.y))return
          set(prev=>(prev+(dx<0?1:-1)+projects.length)%projects.length)
        }}>
          <Terrain index={current}/>
          <div id="case-study" aria-live="polite"><article key={project.client}>
            <p className="discipline">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul>{project.technologies.map(t=><li key={t}>{t}</li>)}</ul>
          </article></div>
        </div>
      </div>
    </div>
  </section>
}

export default function Portfolio(){
  useInitialSection()
  return <>
    <a href="#home" className="skip">Skip to content</a>
    <Navigation/>
    <main>
      <div className="opening">
        <div className="about-scene" aria-hidden="true"/>
        <Hero/>
        <section id="about">
          <div className="wrap split">
            <div className="statement">
              <h2>About me</h2>
              <p className="lead">Why should a caller have to explain the same thing <em>twice?</em></p>
              <p>I’m Jayden, a software engineer at NTT DATA in Johannesburg. I work on ABSA Group’s cloud contact centre, designing how callers find answers and reach the right person.</p>
              <p>I joined NTT DATA as a graduate intern in 2023. Since then, I’ve gone from automating document workflows to supporting deployments in DevOps and building conversational bots with Amazon Lex.</p>
              <p>My favourite part of engineering is the detective work. When someone walks me through their day, I’m listening for the steps they repeat, the clever workarounds they’ve invented and the things they wish they could skip.</p>
            </div>
          </div>
        </section>
      </div>
      <Projects/>
      <Skills/>
      <Timeline/>
      <Education/>
      <Credentials/>
      <section id="contact">
        <div className="wrap split">
          <div><h2>Get in touch</h2><p>Have a role or project in mind? Send me a message here or on LinkedIn.</p><Links/></div>
          <ContactForm/>
        </div>
        <picture className="panorama" aria-hidden="true">
          <source media="(max-width: 800px)" srcSet={sunsetSmall}/>
          <img src={sunset} width="1680" height="840" loading="lazy" decoding="async" alt=""/>
        </picture>
      </section>
    </main>
    <footer className="wrap">
      <div className="signature">
        <Overpass/>
        <div><strong>Jayden Pillay</strong><span>Software Engineer</span></div>
      </div>
      <div className="footer-links">
        <a href={github}>GitHub</a>
        <a href={linkedin}>LinkedIn</a>
        <DownloadCV/>
      </div>
      <a className="top" href="#home">Back to top</a>
    </footer>
  </>
}
