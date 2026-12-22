import { experience } from "../data/site";

function Experiences() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Experience</p>
          <h2>Experience.</h2>
          <p>Deployment into live operations.</p>
        </div>

        <ol className="timeline">
          {experience.map((role) => (
            <li key={`${role.org}-${role.period}`} className="timeline-item">
              <p className="timeline-period">{role.period}</p>
              <p className="timeline-place">{role.place}</p>
              <h3>{role.title}</h3>
              <p className="timeline-org">{role.org}</p>
              <p>{role.summary}</p>
              {role.points.length > 0 ? (
                <ul className="timeline-points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="chip-row">
                {role.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experiences;
