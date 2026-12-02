'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { scenes } from '../lib/content';
export function Logo(){return <svg aria-hidden="true" viewBox="0 0 45 31" width="44" height="32" fill="currentColor"><path d="M6 3h20l-4 6H11l-2 4h12l-8 15H0l3-6h7l2-4H0zM24 11l4-8h6l-7 15L38 3h7L25 28h-7z"/></svg>}
export function Header({active}:{active:number}){
 const [open,setOpen]=useState(false);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);
 const links=[{i:0,label:'Home'},{i:2,label:'About'},{i:3,label:'Skills'},{i:4,label:'Work'},{i:5,label:'Contact'}];
 return <header className={active>0?'scrolled':''}><a href="#index" className="brand" aria-label="Shaurya Vishwakarma, home" onClick={()=>setOpen(false)}><Logo/><span className="wordmark">SHAURYA V.<small>DEVELOPER PORTFOLIO</small></span></a>
 <nav id="main-nav" className={open?'open':''} aria-label="Main navigation">{links.map(({i,label})=><a key={i} href={'#'+scenes[i].toLowerCase()} className={active===i?'selected':''} aria-current={active===i?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
 <div className="header-end"><a className="contact-btn" href="#contact" onClick={()=>setOpen(false)}>Get in touch <ArrowUpRight size={15}/></a><button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>;
}
export function Rail({active}:{active:number}){return <aside className="rail" aria-label="Scene navigation">{scenes.map((s,i)=><a key={s} href={'#'+s.toLowerCase()} aria-label={`Scene ${i+1}: ${s}`} aria-current={active===i?'step':undefined} className={i===active?'on':''}><span>{s}</span></a>)}</aside>}
export function Label({n,children}:{n:string,children:React.ReactNode}){return <div className="eyebrow"><i/> SCENE {n} <b>/</b> {children}</div>}
