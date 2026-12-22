import { experience } from "../data/site";

function Experiences() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Experience</p>
          <h2>From the floor of a restaurant to the rollout of software.</h2>
        </div>

        <ol className="timeline">
          {experience.map((role) => (
            <li key={`${role.org}-${role.period}`} className="timeline-item">
              <div className="timeline-meta">
                <p>{role.period}</p>
                <span>{role.place}</span>
              </div>
              <div className="timeline-body">
                <h3>{role.title}</h3>
                <p className="timeline-org">{role.org}</p>
                <p>{role.summary}</p>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="chip-row">
                  {role.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experiences;
