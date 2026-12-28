import { useEffect, useRef } from 'react'

// Lens geometry inspired by github.com/pokhrelsamir/liquid_glass_navbar.
// A small map scales with the capsule. Neutral red/green in the middle leaves
// the type area undistorted, with inward sampling confined to the bevel.
function rimMap(width:number,height:number){
  const canvas=document.createElement('canvas')
  const h=32
  const w=Math.round(h*width/height)
  canvas.width=w
  canvas.height=h
  // The map is encoded immediately. Keep the pixels on the CPU for readback.
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  if(!ctx)return
  const pixels=ctx.createImageData(w,h)
  const radius=h/2
  for(let y=0;y<h;y++){
    const dy=y+.5-radius
    for(let x=0;x<w;x++){
      const dx=x+.5-Math.max(radius,Math.min(w-radius,x+.5))
      const r2=Math.min(1,(dx*dx+dy*dy)/(radius*radius))
      const bend=127*r2*r2/radius
      const i=(y*w+x)*4
      pixels.data[i]=128-dx*bend
      pixels.data[i+1]=128-dy*bend
      pixels.data[i+3]=255
    }
  }
  ctx.putImageData(pixels,0,0)
  return canvas.toDataURL()
}

export function GlassFilter(){
  const image=useRef<SVGFEImageElement>(null)
  useEffect(()=>{
    const map=image.current!
    const surface=map.closest('header')!.querySelector<HTMLElement>('.glass-surface')!
    const plain=matchMedia('(prefers-reduced-transparency: reduce), (forced-colors: active), (prefers-reduced-motion: reduce)')
    if(!CSS.supports('backdrop-filter','blur(7px) url("#bar-glass")'))return

    // Only the fixed outer rim needs a filter. Sliding and stretching the
    // selected tab must never trigger a canvas redraw.
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect
      if(!width || !height)return
      const data=rimMap(width,height)
      if(!data)return
      map.setAttribute('href',data)
      surface.style.setProperty('--refraction','url("#bar-glass")')
    })
    function sync(){
      observer.disconnect()
      surface.style.removeProperty('--refraction')
      if(!plain.matches)observer.observe(surface)
    }
    sync()
    plain.addEventListener('change',sync)
    return ()=>{
      plain.removeEventListener('change',sync)
      observer.disconnect()
      surface.style.removeProperty('--refraction')
    }
  },[])
  return <svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
    <defs>
      <filter id="bar-glass" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage ref={image} width="100%" height="100%" preserveAspectRatio="none" result="rim"/>
        <feDisplacementMap in="SourceGraphic" in2="rim" scale="38" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>
}
