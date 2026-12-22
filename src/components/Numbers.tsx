import { figures } from "../data/site";
import Reveal from "./Reveal";

function Numbers() {
  return (
    <section className="section showcase numbers" id="numbers">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Background</p>
          <h2>Operations, then software.</h2>
          <p>Fifteen years in hospitality, then production deployment.</p>
        </div>
        <div className="figure-list">
          {figures.map((figure) => (
            <Reveal key={figure.label} className="figure" variant="scale">
              <strong>{figure.value}</strong>
              <span>{figure.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Numbers;
