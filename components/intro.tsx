import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Label } from "./navigation";
export default function Intro() {
  return (
    <section className="scene intro" id="index">
      <div className="hero-field">
        <div className="field-meta mono">
          <span>
            <i className="status" /> SYSTEM ONLINE
          </span>
          <span>
            PORTFOLIO <em>/</em> VOL. 01
          </span>
        </div>
        <div className="hero-content">
          <Label n="01">Introduction</Label>
          <h1 aria-label="Shaurya Vishwakarma">
            {["SHAURYA", "VISHWAKARMA"].map((w) => (
              <span className="name-line" aria-hidden="true" key={w}>
                {[...w].map((c, i) => (
                  <span className="letter" key={i}>
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="tagline">
            <i />
            Engineering ideas into experiences.
          </p>
          <div className="hero-actions">
            <a className="primary" href="#projects">
              Explore projects <ArrowUpRight size={18} />
            </a>
            <a className="text-btn" href="#about">
              About me <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <figure className="assembly">
          <img
            src="/assembly.webp"
            width="928"
            height="1152"
            fetchPriority="high"
            alt="Exploded titanium computing core with a lime circuit layer and black cooling fins"
          />
          <figcaption className="mono">
            <b>FIG. 01</b> / MODULAR CORE
          </figcaption>
        </figure>
        <span className="cross tl">+</span>
        <span className="cross tr">+</span>
        <span className="cross bl">+</span>
        <span className="cross br">+</span>
      </div>
      <div className="scene-base">
        <a href="#developer" className="scroll-cue">
          <span>
            <ArrowDown size={17} />
          </span>{" "}
          SCROLL TO EXPLORE
        </a>
        <div className="meter">
          <strong>01</strong>
          <small>/ 06</small>
          <i />
        </div>
      </div>
    </section>
  );
}
