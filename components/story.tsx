"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Label } from "./navigation";
import { skills, bio } from "../lib/content";
const Core = dynamic(() => import("./core"), { ssr: false });
export function Developer() {
  const ref = useRef<HTMLElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const node = ref.current!;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (
          e.isIntersecting &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          try {
            const gl = document.createElement("canvas").getContext("webgl2");
            if (gl) {
              gl.getExtension("WEBGL_lose_context")?.loseContext();
              setHost(node);
            }
          } catch {}
          obs.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} className="scene story" id="developer">
      <Label n="02">The developer</Label>
      <div className="story-body">
        <h2 className="statement">
          Not just
          <br />
          writing code.
          <br />
          <span>Building systems.</span>
          <br />
          Solving problems.
        </h2>
        <div className="model">
          {host ? (
            <Core host={host} />
          ) : (
            <img
              src="/assembly.webp"
              loading="lazy"
              alt="Modular core assembly"
            />
          )}
        </div>
      </div>
      <div className="technical-note">FIG. 02 / ASSEMBLY STUDY</div>
    </section>
  );
}
export function About() {
  return (
    <section className="scene story" id="about">
      <Label n="03">About me</Label>
      <div className="about-copy">
        <div className="mono accent">PROFILE / SV—01</div>
        <h2>Behind the system.</h2>
        <p aria-label={bio}>
          {bio.split(" ").map((w, i) => (
            <span className="word" aria-hidden="true" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
      <div className="technical-note">DISCIPLINE / COMPUTER SCIENCE</div>
    </section>
  );
}
export function Expertise() {
  return (
    <section className="scene story" id="expertise">
      <Label n="04">Expertise</Label>
      <div className="skill-layout">
        <div>
          <h2>
            The tools and thinking
            <br />
            <span>behind the work.</span>
          </h2>
          <div className="network" aria-hidden="true">
            {skills.map((s, i) => (
              <i key={s[0]} style={{ transform: `rotate(${i * 45}deg)` }} />
            ))}
            <b />
          </div>
        </div>
        <div className="skill-list">
          {skills.map(([label, value, description], i) => (
            <article key={label} tabIndex={0}>
              <small>
                0{i + 1} / {label}
              </small>
              <h3>{value}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="technical-note">SYSTEM MAP / FOUR NODES</div>
    </section>
  );
}
