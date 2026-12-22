import { useEffect, useRef, useState } from "react";
import { profile } from "../data/site";
import CvLink from "./CvLink";

const pipelineStages = [
  {
    id: "build",
    label: "Build",
    detail: "Backend, APIs, and the interface the release needs.",
  },
  {
    id: "test",
    label: "Test",
    detail: "Checks before the build is released.",
  },
  {
    id: "deploy",
    label: "Deploy",
    detail: "The path from build to a live venue.",
  },
  {
    id: "live",
    label: "Live in venue",
    detail: "Running in the venue after go-live.",
  },
];

function Hero() {
  const pinRef = useRef<HTMLDivElement>(null);
  const spaceRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const pipelineRef = useRef<HTMLOListElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const [stops, setStops] = useState<number[]>([]);

  useEffect(() => {
    const node = visualRef.current;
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

  useEffect(() => {
    const pipeline = pipelineRef.current;
    const visual = visualRef.current;
    if (!pipeline || !visual) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const markers = pipeline.querySelectorAll(".hero-pipeline-marker");
      const box = pipeline.getBoundingClientRect();
      if (!markers.length) return;
      const nextStops = [...markers].map((marker) => {
        const rect = marker.getBoundingClientRect();
        return rect.top + rect.height / 2 - box.top;
      });
      setStops((current) =>
        current.length === nextStops.length &&
        current.every((value, index) => Math.abs(value - nextStops[index]) < 0.5)
          ? current
          : nextStops
      );
    };

    const update = () => {
      measure();

      if (motionQuery.matches) {
        setProgress(1);
        return;
      }

      const pin = pinRef.current;
      const space = spaceRef.current;
      const grid = visual.closest(".hero-grid");
      if (!pin || !grid) return;

      const header = 64;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;

      if (desktop) {
        const extra = Math.max(1, space?.offsetHeight ?? 1);
        const traveled = header - pin.getBoundingClientRect().top;
        setProgress(Math.min(1, Math.max(0, traveled / extra)));
        return;
      }

      const stickTop = header + 16;
      const visualRect = visual.getBoundingClientRect();
      if (visualRect.top > stickTop + 1) {
        setProgress(0);
        return;
      }

      const pipelineSpace = grid.querySelector<HTMLElement>(".hero-pipeline-space");
      const extra = Math.max(1, pipelineSpace?.offsetHeight ?? 1);
      const remaining = grid.getBoundingClientRect().bottom - visualRect.bottom;
      setProgress(Math.min(1, Math.max(0, 1 - remaining / extra)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motionQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  const lastIndex = pipelineStages.length - 1;
  const activeIndex = Math.min(lastIndex, Math.floor(progress * pipelineStages.length));
  const trackStart = stops[0] ?? 0;
  const travelerY = stops[activeIndex] ?? trackStart;

  return (
    <div className="hero-pin" id="about" ref={pinRef}>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              {profile.location} · {profile.languageCodes}
            </p>
            <h1>Software that ships to live venues.</h1>
            <p className="hero-identity">
              <span>{profile.title}</span>
            </p>
            <p className="hero-lead">
              I build production backends and deploy them into live venues for operators
              and internal teams.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">
                See selected work
              </a>
              <CvLink className="btn btn-ghost" />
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
            className="hero-visual"
            ref={visualRef}
            style={
              offset.x || offset.y
                ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
                : undefined
            }
            aria-hidden="true"
          >
            <ol
              className="hero-pipeline"
              ref={pipelineRef}
              style={{
                ["--pipeline-progress" as string]: String(progress),
                ["--pipeline-start" as string]: `${trackStart}px`,
                ["--pipeline-end" as string]: `${stops[lastIndex] ?? trackStart}px`,
              }}
            >
              <span
                className="hero-pipeline-fill"
                style={{ height: `${Math.max(0, travelerY - trackStart)}px` }}
              />
              <span
                className="hero-pipeline-traveler"
                style={{ top: `${travelerY}px` }}
              />
              {pipelineStages.map((stage, index) => (
                <li
                  key={stage.id}
                  className={index === activeIndex ? "is-live" : undefined}
                >
                  <span className="hero-pipeline-marker" />
                  <div>
                    <strong>{stage.label}</strong>
                    <p>{stage.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="hero-pipeline-space" aria-hidden="true" />
        </div>
      </section>
      <div className="hero-pin-space" ref={spaceRef} aria-hidden="true" />
    </div>
  );
}

export default Hero;
