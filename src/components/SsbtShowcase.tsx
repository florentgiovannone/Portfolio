import { useEffect, useRef, useState } from "react";
import { ssbtBlocks, ssbtCaseStudy } from "../data/site";
import { useReveal } from "../hooks/useReveal";

function KioskDiagram({ active }: { active: string }) {
  return (
    <svg
      className="kiosk"
      viewBox="0 0 280 420"
      role="img"
      aria-label="Self-service terminal diagram"
    >
      <rect className="kiosk-shell" x="48" y="16" width="184" height="388" rx="22" />
      <rect className="kiosk-screen" x="68" y="40" width="144" height="196" rx="10" />
      <g className={active === "auth" ? "kiosk-part is-active" : "kiosk-part"}>
        <rect x="84" y="62" width="112" height="18" rx="4" />
        <rect x="84" y="90" width="112" height="18" rx="4" />
        <rect x="104" y="122" width="72" height="22" rx="11" />
      </g>
      <g className={active === "demo" ? "kiosk-part is-active" : "kiosk-part"}>
        <rect x="84" y="160" width="52" height="52" rx="8" />
        <rect x="144" y="160" width="52" height="52" rx="8" />
      </g>
      <g className={active === "rollout" ? "kiosk-part is-active" : "kiosk-part"}>
        <rect x="78" y="256" width="124" height="36" rx="8" />
        <circle cx="140" cy="318" r="10" />
      </g>
      <g className={active === "support" ? "kiosk-part is-active" : "kiosk-part"}>
        <rect x="92" y="344" width="96" height="28" rx="8" />
      </g>
    </svg>
  );
}

function SsbtBlock({
  id,
  title,
  line,
  active,
  onNode,
}: {
  id: string;
  title: string;
  line: string;
  active: boolean;
  onNode: (node: HTMLElement | null) => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <article
      className={`ssbt-block reveal reveal-rise${visible ? " is-visible" : ""}${active ? " is-active" : ""}`}
      data-block={id}
      ref={(node) => {
        ref(node);
        onNode(node);
      }}
    >
      <h4>{title}</h4>
      <p>{line}</p>
    </article>
  );
}

function SsbtShowcase() {
  const [active, setActive] = useState(ssbtBlocks[0].id);
  const blockRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const nodes = blockRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return undefined;

    const pickActive = () => {
      const mid = window.innerHeight * 0.42;
      let best: HTMLElement | undefined;
      let bestDist = Number.POSITIVE_INFINITY;

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 72 || rect.top > window.innerHeight - 24) continue;
        const dist = Math.abs(rect.top + rect.height / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = node;
        }
      }

      const id = best?.getAttribute("data-block");
      if (id) setActive(id);
    };

    const observer = new IntersectionObserver(() => pickActive(), {
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    nodes.forEach((node) => observer.observe(node));
    window.addEventListener("scroll", pickActive, { passive: true });
    window.addEventListener("resize", pickActive);
    pickActive();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickActive);
      window.removeEventListener("resize", pickActive);
    };
  }, []);

  return (
    <article className="lead-project" id="ssbt">
      <div className="ssbt-layout">
        <div className="ssbt-diagram">
          <div className="section-head">
            <p className="eyebrow">{ssbtCaseStudy.meta}</p>
            <h3>{ssbtCaseStudy.title}</h3>
            <p>An Android kiosk application deployed into live venues.</p>
          </div>
          <KioskDiagram active={active} />
        </div>
        <div className="ssbt-blocks">
          {ssbtBlocks.map((block, index) => (
            <SsbtBlock
              key={block.id}
              id={block.id}
              title={block.title}
              line={block.line}
              active={active === block.id}
              onNode={(node) => {
                blockRefs.current[index] = node;
              }}
            />
          ))}
        </div>
      </div>

      <div className="lead-case">
        <p className="eyebrow">{ssbtCaseStudy.meta}</p>
        <h3>{ssbtCaseStudy.title}</h3>
        <dl className="case-study">
          <div>
            <dt>Problem</dt>
            <dd>{ssbtCaseStudy.problem}</dd>
          </div>
          <div>
            <dt>What I built</dt>
            <dd>{ssbtCaseStudy.built}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              <ul className="chip-row">
                {ssbtCaseStudy.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{ssbtCaseStudy.outcome}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export default SsbtShowcase;
