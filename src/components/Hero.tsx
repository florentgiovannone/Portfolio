import { useEffect, useRef, useState } from "react";
import { profile } from "../data/site";
import Pipeline from "./Pipeline";

function Hero() {
  const pipelineRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const node = pipelineRef.current;
    if (!node) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const reset = () => setOffset({ x: 0, y: 0 });

    const onMove = (event: MouseEvent) => {
      if (motionQuery.matches || !pointerQuery.matches || !desktopQuery.matches) {
        reset();
        return;
      }

      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 20;
      setOffset({
        x: Math.max(-10, Math.min(10, x)),
        y: Math.max(-10, Math.min(10, y)),
      });
    };

    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", reset);
    motionQuery.addEventListener("change", reset);
    pointerQuery.addEventListener("change", reset);
    desktopQuery.addEventListener("change", reset);

    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", reset);
      motionQuery.removeEventListener("change", reset);
      pointerQuery.removeEventListener("change", reset);
      desktopQuery.removeEventListener("change", reset);
    };
  }, []);

  return (
    <section className="hero" id="about">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-lead">
            I build and ship production software — Python, TypeScript, PostgreSQL, AWS —
            and deploy it into live venues.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              See selected work
            </a>
            <a className="btn btn-ghost" href={profile.cvPath} download>
              Download CV
            </a>
          </div>
          <p className="hero-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>

        <div
          className="hero-pipeline"
          ref={pipelineRef}
          style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        >
          <Pipeline parallax />
        </div>
      </div>
    </section>
  );
}

export default Hero;
