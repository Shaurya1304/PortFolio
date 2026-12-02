import { ArrowUpRight } from "lucide-react";
import { Label } from "./navigation";
import { projects, github } from "../lib/content";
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
          {["INPUT", "RETRIEVE", "CONTEXT", "ANSWER"].map((x, i) => (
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
          {[36, 52, 44, 68, 84, 100].map((h, i) => (
            <i
              key={i}
              style={{ height: h + "%", "--i": i } as React.CSSProperties}
            />
          ))}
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
                  <a
                    href={github + "?tab=repositories"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub profile <ArrowUpRight size={15} />
                  </a>
                  <small>DEMO / COMING SOON</small>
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
