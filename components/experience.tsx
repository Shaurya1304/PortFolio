"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MotionConfig, motion } from "motion/react";
import { Header, Rail } from "./navigation";
import Intro from "./intro";
import { Developer, About, Expertise } from "./story";
import Projects from "./projects";
import Contact from "./contact";
gsap.registerPlugin(ScrollTrigger);
export default function Experience() {
  const main = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const nodes = Array.from(
      main.current!.querySelectorAll<HTMLElement>(".scene"),
    );
    const ctx = gsap.context(() => {
      nodes.forEach((n, i) =>
        ScrollTrigger.create({
          trigger: n,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        }),
      );
    }, main);
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 760px)",
        all: "all",
      },
      (context) => {
        const { motion, mobile } = context.conditions!;
        if (!motion) return;
        const lenis = new Lenis({ duration: 0.8, anchors: false });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        lenis.on("scroll", ScrollTrigger.update);
        const jumps: Record<string, ScrollTrigger> = {};
        nodes.forEach((node, i) => {
          const q = gsap.utils.selector(node);
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: node,
              start: "top top",
              pin: true,
              scrub: true,
              end: () =>
                "+=" +
                Math.round(
                  window.innerHeight *
                    (i === 4 ? (mobile ? 3.8 : 4.6) : mobile ? 0.56 : 1.1),
                ),
              invalidateOnRefresh: true,
              onToggle: (s) => {
                if (s.isActive) setActive(i);
              },
              onUpdate: (s) => {
                node.dataset.progress = String(s.progress);
                node.style.setProperty("--p", String(s.progress));
                if (i === 1) node.dispatchEvent(new Event("draw"));
              },
            },
          });
          jumps[node.id] = tl.scrollTrigger!;
          if (i === 0) {
            tl.to(
              q(".hero-actions,.tagline,.eyebrow"),
              { opacity: 0, y: -20, duration: 0.35 },
              0,
            )
              .to(
                q(".letter"),
                {
                  y: (k: number) => -45 - k * 5,
                  x: (k: number) => k * 2,
                  opacity: 0,
                  stagger: 0.012,
                  duration: 0.62,
                },
                0.1,
              )
              .to(
                q(".assembly"),
                { scale: 1.14, rotation: -6, y: -30, duration: 1 },
                0,
              )
              .to(q(".assembly"), { opacity: 0.23, duration: 0.3 }, 0.7);
          } else if (i === 1) {
            tl.fromTo(
              q(".statement"),
              { clipPath: "inset(0 0 45% 0)" },
              { clipPath: "inset(0 0 0% 0)", duration: 1 },
            ).to(q(".model"), { scale: 1.08, duration: 0.6 }, 0.3);
          } else if (i === 2) {
            tl.fromTo(
              q(".word"),
              { opacity: 0.24 },
              { opacity: 1, stagger: 0.09, duration: 0.45 },
            );
          } else if (i === 3) {
            tl.fromTo(
              q(".skill-list article"),
              { opacity: 0.32, x: 15 },
              { opacity: 1, x: 0, stagger: 0.45, duration: 0.32 },
            ).to(
              q(".network"),
              { rotation: 80, scale: 0.82, duration: 1.7 },
              0,
            );
          } else if (i === 4) {
            const track = q(".project-track");
            const acts = q(".project");
            acts.forEach((el: HTMLElement, k: number) => {
              if (k) tl.to(track, { xPercent: -100 * k, duration: 0.46 });
              if (k === 0) {
                tl.fromTo(
                  el.querySelector(".cube"),
                  { rotationX: 0, rotationZ: 0 },
                  { rotationX: 54, rotationZ: -37, duration: 0.7 },
                ).fromTo(
                  el.querySelectorAll(".cube i"),
                  { z: 0 },
                  { z: (j: number) => j * 7, duration: 0.65 },
                  "<.15",
                );
              } else if (k === 1) {
                tl.fromTo(
                  el.querySelectorAll(".docs i"),
                  { opacity: 0.18, y: 50, rotationY: 60 },
                  {
                    opacity: 1,
                    y: 0,
                    rotationY: 0,
                    stagger: 0.22,
                    duration: 0.48,
                  },
                );
              } else {
                tl.fromTo(
                  el.querySelectorAll(".academic i"),
                  { scaleY: 0.08, opacity: 0.3 },
                  { scaleY: 1, opacity: 1, stagger: 0.14, duration: 0.52 },
                );
              }
              tl.fromTo(
                el.querySelectorAll(".steps span"),
                { opacity: 0.25 },
                { opacity: 1, stagger: 0.1, duration: 0.3 },
                "<",
              );
            });
          } else {
            tl.fromTo(
              q("h2"),
              { clipPath: "inset(0 0 0% 0)", y: 12 },
              { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1 },
            );
          }
        });
        const navigate = (e: MouseEvent) => {
          const a = (e.target as Element).closest<HTMLAnchorElement>(
            'a[href^="#"]',
          );
          const id = a?.hash.slice(1);
          if (id && jumps[id]) {
            e.preventDefault();
            lenis.scrollTo(jumps[id].start + 1, { immediate: true });
            history.replaceState(null, "", "#" + id);
            nodes.find((n) => n.id === id)?.focus({ preventScroll: true });
          }
        };
        nodes.forEach((n) => (n.tabIndex = -1));
        document.addEventListener("click", navigate);
        ScrollTrigger.refresh();
        let live = true;
        document.fonts.ready.then(() => {
          if (live) ScrollTrigger.refresh();
        });
        return () => {
          live = false;
          document.removeEventListener("click", navigate);
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <Header active={active} />
      <main ref={main}>
        <Intro />
        <Developer />
        <About />
        <Expertise />
        <Projects />
        <Contact />
      </main>
      <Rail active={active} />
      <motion.div className="top-progress" animate={{ scaleX: active / 5 }} />
    </MotionConfig>
  );
}
