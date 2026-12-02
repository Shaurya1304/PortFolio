import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Label } from './navigation';
import { portfolio } from '../lib/content';
export default function Intro() {
  return <section className="scene intro" id="index">
    <div className="hero-field">
      <div className="field-meta mono"><span><i className="status" /> Available for opportunities</span><span>{portfolio.location} <em>/</em> PORTFOLIO 01</span></div>
      <div className="hero-content">
        <Label n="01">Introduction</Label>
        <h1 aria-label="Shaurya Vishwakarma">{['SHAURYA','VISHWAKARMA'].map(w=><span className="name-line" aria-hidden="true" key={w}>{[...w].map((c,i)=><span className="letter" key={i}>{c}</span>)}</span>)}</h1>
        <p className="tagline"><i />Engineering ideas into meaningful experiences.</p>
        <p className="hero-intro">Computer Science undergraduate exploring the intersection of software engineering and intelligent technologies.</p>
        <div className="hero-actions"><a className="primary" href="#projects">Explore my work <ArrowUpRight size={18}/></a><a className="text-btn" href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>{portfolio.linkedin && <a className="text-btn" href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>}</div>
      </div>
      <figure className="assembly"><img src="/assembly.webp" width="928" height="1152" fetchPriority="high" alt="Exploded metallic computing core with a lime circuit layer"/><figcaption className="mono"><b>FIG. 01</b> / MODULAR CORE</figcaption></figure>
      <span className="cross tl">+</span><span className="cross tr">+</span><span className="cross bl">+</span><span className="cross br">+</span>
    </div>
    <div className="scene-base"><a href="#developer" className="scroll-cue"><span><ArrowDown size={17}/></span> SCROLL TO EXPLORE</a><div className="meter"><strong>01</strong><small>/ 06</small><i/></div></div>
  </section>;
}
