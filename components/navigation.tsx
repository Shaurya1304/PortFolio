"use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { scenes } from "../lib/content";
export function Logo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 45 31"
      width="44"
      height="32"
      fill="currentColor"
    >
      <path d="M6 3h20l-4 6H11l-2 4h12l-8 15H0l3-6h7l2-4H0zM24 11l4-8h6l-7 15L38 3h7L25 28h-7z" />
    </svg>
  );
}
export function Header({ active }: { active: number }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <a
        href="#index"
        className="brand"
        aria-label="Shaurya Vishwakarma, index"
      >
        <Logo />
        <span className="wordmark">
          SHAURYA V.<small>DEVELOPER PORTFOLIO</small>
        </span>
      </a>
      <nav className={open ? "open" : ""} aria-label="Main navigation">
        {[0, 2, 3, 4].map((i) => (
          <a
            key={i}
            href={"#" + scenes[i].toLowerCase()}
            className={active === i ? "selected" : ""}
            onClick={() => setOpen(false)}
          >
            {scenes[i]}
          </a>
        ))}
      </nav>
      <div className="header-end">
        <a
          className="contact-btn"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Get in touch <ArrowUpRight size={15} />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Rail({ active }: { active: number }) {
  return (
    <aside className="rail" aria-label="Scene navigation">
      {scenes.map((s, i) => (
        <a
          key={s}
          href={"#" + s.toLowerCase()}
          aria-label={`Scene ${i + 1}: ${s}`}
          aria-current={active === i ? "step" : undefined}
          className={i === active ? "on" : ""}
        >
          <span>{s}</span>
        </a>
      ))}
    </aside>
  );
}
export function Label({
  n,
  children,
}: {
  n: string;
  children: React.ReactNode;
}) {
  return (
    <div className="eyebrow">
      <i /> SCENE {n} <b>/</b> {children}
    </div>
  );
}
