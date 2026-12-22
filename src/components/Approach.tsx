import { approachSteps } from "../data/site";
import Reveal from "./Reveal";

function Approach() {
  return (
    <section className="section" id="approach">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Approach</p>
          <h2>How I work.</h2>
          <p>From the first conversation with operators to support after go-live.</p>
        </div>
        <ol className="approach-list">
          {approachSteps.map((step, index) => (
            <Reveal as="li" key={step.id} className="approach-step">
              <span className="approach-index">0{index + 1}</span>
              <div>
                <h3>{step.label}</h3>
                <p>{step.line}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Approach;
