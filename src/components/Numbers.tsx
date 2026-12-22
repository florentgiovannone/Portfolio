import { figures } from "../data/site";
import Reveal from "./Reveal";

function Numbers() {
  return (
    <section className="section numbers" id="numbers">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Numbers</p>
          <h2>The work in figures.</h2>
          <p>Operations first, then one production platform.</p>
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
