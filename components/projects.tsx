import { ArrowUpRight } from "lucide-react";
import { Label } from "./navigation";
import { projects } from "../lib/content";
function Diagram({ index }: { index: number }) {
  return (
    <div className={"diagram d" + index} aria-hidden="true">
      <div className="diagram-grid" />
      {index === 0 ? (
        <div className="cube">
          {Array.from({ length: 11 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
      ) : index === 1 ? (
        <div className="docs">
          {["DOCUMENT", "CHUNKS", "RETRIEVE", "CONTEXT"].map((x, i) => (
            <i key={x} style={{ "--i": i } as React.CSSProperties}>
              <b>0{i + 1}</b>
              {x}
              <hr />
              <hr />
            </i>
          ))}
        </div>
      ) : (
        <div className="academic">
          <div className="academic-heading"><span>CLASSROOM COMPANION</span><b>ScholarAI</b></div>
          {['Test generation','Assignment evaluation','Identify weak areas','Study resources'].map((label, i) => <i key={label}><span>0{i+1}</span>{label}<b>↗</b></i>)}
          <small>CONCEPTUAL VISUALIZATION / NOT A SCREENSHOT</small>
        </div>
      )}
    </div>
  );
}
export default function Projects() {
  return (
    <section className="scene story projects" id="projects">
      <Label n="05">Selected projects</Label>
      <div className="project-window">
        <div className="project-track">
          {projects.map((p, i) => (
            <article className="project" key={p.title}>
              <div>
                <div className="mono accent">PROJECT 0{i + 1} / 03</div>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {p.github ? <a href={p.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a> : <small>GITHUB / TO BE ADDED</small>}
                  {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a> : <small>DEMO / TO BE ADDED</small>}
                </div>
              </div>
              <div className="visual">
                <Diagram index={i} />
                <div className="steps">
                  {p.steps.map((s, j) => (
                    <span key={s}>
                      <b>0{j + 1}</b>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="technical-note">PROJECT ARCHIVE / 01—03</div>
    </section>
  );
}
