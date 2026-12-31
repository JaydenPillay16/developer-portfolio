import { useEffect, useRef, useState } from 'react'
import { Timeline, Skills, Education, Credentials } from './Chapters'
import { useProjectRail } from './useProjectRail'
import { Check, FileText, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { projects, projectIcon } from './record'
import stage from './project-stage.svg?no-inline'
import voice from './voice.svg?no-inline'
import records from './records.svg?no-inline'
import quality from './quality.svg?no-inline'
import { ContactForm } from './shared'
import sunset from './afterglow-wide.avif'
import sunsetSmall from './afterglow-small.avif'
import { useInitialSection, useLens, useSectionTransitions } from './navigation'
import { GlassFilter } from './GlassFilter'
import './horizon.css'
import './afterglow.css'
import './journey.css'
import './glass.css'
import './mobile.css'

const cv = "/Jayden-Pillay-CV.pdf"
const github = "https://github.com/JaydenPillay16"
const linkedin = "https://www.linkedin.com/in/jayden-pillay-44947a261/"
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
  const lens = useLens(active)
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
      offsets=targets.map(el=>{
        const top=el.getBoundingClientRect().top+scrollY
        if(el.id!=='contact' && el.id!=='education')return top
        // Change chapters as the sky clears the previous section.
        const bank=el.querySelector<HTMLElement>('.wrap')!.offsetTop
        return top+Math.min(bank/2,innerHeight*.2)
      })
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

      <div className="portrait">
        <img src="/images/hero-portrait-cutout.webp"
          srcSet="/images/portrait-840.webp 840w, /images/hero-portrait-cutout.webp 1000w"
          sizes="(max-width: 539px) min(139vw, 58svh), (max-width: 800px) and (min-height: 541px) min(139vw, 58svh), min(67vw, 96svh)"
          alt="Jayden Pillay" width="1000" height="1075" fetchPriority="high"/>
      </div>
    </div>
    <div className="cloud" aria-hidden="true"/>
    <div className="wrap ground">
      <div className="intro">
        <p><strong>Software Engineer</strong> Cloud systems and automation <span>at NTT DATA.</span></p>
        <a href="#projects" className="button">View projects</a>
      </div>
      <div className="meta">
        <div className="place"><MapPin size={15} aria-hidden="true"/>Johannesburg, South Africa</div>
        <Links/>
      </div>
    </div>
  </section>
}

const illustrations:Record<string,string>={voice,records,quality}

function Contours(){
  return <svg className="contours" aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none">
    <defs>
      <linearGradient id="ridge-light">
        <stop stopColor="#ff7437"/>
        <stop offset=".41" stopColor="#ffb274"/>
        <stop offset=".65" stopColor="#96cbff"/>
        <stop offset="1" stopColor="#438afa"/>
      </linearGradient>
      <g id="relief">
        {Array.from({length:22},(_,i)=>{
          const y=i*4
          return <path key={i} id={i===0?'crest':undefined} pathLength="1"
            d={`M-12 ${95+y} C170 ${156+y},230 ${-77+y*2},450 ${48+y} S790 ${232-y},980 ${115-y*.4} S1310 ${20+y},1460 ${66+y}`}/>
        })}
      </g>
    </defs>
    <use href="#relief" stroke="url(#ridge-light)"/>
    <use className="crest-halo" href="#crest"/>
    <use className="crest-light" href="#crest"/>
  </svg>
}

function Projects(){
  const {section,rail,indicator,index,select}=useProjectRail(projects.length)
  function navigate(event:React.KeyboardEvent<HTMLButtonElement>,i:number){
    const last=projects.length-1
    const next=event.key==='ArrowRight' ? (i+1)%projects.length :
      event.key==='ArrowLeft' ? (i+last)%projects.length :
      event.key==='Home' ? 0 : event.key==='End' ? last : -1
    if(next<0)return
    event.preventDefault()
    document.getElementById('client-'+next)?.focus({preventScroll:true})
    select(next,'instant')
  }
  const gesture=useRef<{x:number,y:number}|null>(null)
  const swipe={
    onPointerDown(event:React.PointerEvent){
      if(!event.isPrimary)return
      gesture.current=event.pointerType==='touch'
        ? {x:event.clientX,y:event.clientY} : null
    },
    onPointerCancel(event:React.PointerEvent){if(event.isPrimary)gesture.current=null},
    onPointerUp(event:React.PointerEvent){
      if(!event.isPrimary)return
      const start=gesture.current
      gesture.current=null
      if(!start || event.pointerType!=='touch')return
      const dx=event.clientX-start.x
      if(Math.abs(dx)<48 || Math.abs(dx)<1.6*Math.abs(event.clientY-start.y))return
      select((index+(dx<0?1:-1)+projects.length)%projects.length)
    }
  }
  const scene=projects[index].illustration
  return <section id="projects" ref={section} aria-labelledby="work-title">
    <Contours/>
    <div className="projects">
      <div className="project-light" aria-hidden="true"/>
      <div className="wrap split">
        <div className="atlas">
          <h2 id="work-title">Projects</h2>
          <div className="project-scene" aria-hidden="true" data-scene={scene} {...swipe}>
            <img width="640" height="460" src={stage} alt="" loading="lazy" decoding="async"/>
            <div className="projection">
              {projects.map(({illustration})=>
                <img key={illustration} width="640" height="460" src={illustrations[illustration]}
                  data-current={illustration===scene} alt="" loading="lazy" decoding="async"/>
              )}
            </div>
          </div>
        </div>
        <div className="explorer" style={{'--clients':projects.length} as React.CSSProperties}>
          <div className="clients" role="tablist" aria-label="Featured projects">
            {projects.map(({client},i)=>
              <button key={client} id={'client-'+i} role="tab" aria-selected={i===index}
                aria-controls={'work-'+i} tabIndex={i===index?0:-1}
                onClick={e=>select(i,e.detail?'auto':'instant')} onKeyDown={e=>navigate(e,i)}>{client}</button>
            )}
            <span ref={indicator} aria-hidden="true"/>
          </div>
          <div className="project-rail" ref={rail} tabIndex={-1}>
            {projects.map((project,i)=>
              <div key={project.client} id={'work-'+i} role="tabpanel" aria-labelledby={'client-'+i}
                tabIndex={i===index?0:-1} aria-hidden={i!==index}>
                <div className="discipline">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.technologies.map(t=><li key={t}><span aria-hidden>{projectIcon(t)}</span>{t}</li>)}</ul>
              </div>
            )}
          </div>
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
              <p className="lead">Where does a simple task <em>get complicated?</em></p>
              <p>I’m Jayden Pillay, a software engineer at NTT&nbsp;DATA in Johannesburg. I develop business applications, connect cloud services and automate the repetitive parts of people’s jobs.</p>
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
        <div className="sundown" aria-hidden="true"/>
        <div className="wrap split">
          <div><h2>Get in touch</h2><p>Have a role or project in mind? Send me a message here or on LinkedIn.</p><Links/></div>
          <ContactForm/>
        </div>
        <picture className="panorama" aria-hidden="true">
          <source media="(max-width: 800px)" srcSet={sunsetSmall} width="1296" height="432"/>
          <img src={sunset} width="2172" height="724" loading="lazy" decoding="async" alt=""/>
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
