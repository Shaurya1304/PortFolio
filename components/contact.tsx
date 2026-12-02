import { ArrowUp, ArrowUpRight, Download } from 'lucide-react';
import { Label } from './navigation';
import { portfolio } from '../lib/content';
export default function Contact(){return <section className="scene story" id="contact"><Label n="06">Contact</Label><div className="contact-body"><h2>Let&apos;s build<br/>something<br/><span>meaningful.</span></h2><div className="contact-links">
{portfolio.email?<a href={`mailto:${portfolio.email}`}>Email <ArrowUpRight/></a>:<span>Email <small>ADDRESS TO BE ADDED</small></span>}
<a href={portfolio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>
{portfolio.linkedin?<a href={portfolio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a>:<span>LinkedIn <small>PROFILE TO BE ADDED</small></span>}
{portfolio.resume?<a href={portfolio.resume} download>Download résumé <Download/></a>:<span>Résumé <small>TO BE ADDED</small></span>}
</div></div><footer><small>© SHAURYA VISHWAKARMA · {portfolio.location}</small><a href="#index">Back to top <ArrowUp size={15}/></a></footer></section>}
