import { skillGroups } from "../data/site";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Skills</p>
          <h2>Skills.</h2>
          <p>The stack I use to build and deploy.</p>
        </div>
        <div className="skill-list">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <ul className="chip-row">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
