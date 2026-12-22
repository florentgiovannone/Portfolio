import { beforeSoftware } from "../data/site";
import Reveal from "./Reveal";

function BeforeSoftware() {
  return (
    <section className="section" id="before">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Before software</p>
          <h2>Hospitality, then code.</h2>
          <p>Fifteen years of operations before production engineering.</p>
        </div>
        <Reveal>
          <ul className="before-list">
            {beforeSoftware.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export default BeforeSoftware;
