import { skillGroups } from "../data/site";

function Skills() {
  return (
    <section className="section section-tight" id="skills">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Toolkit</p>
          <h2>The stack I use to build, explain, deploy, and speed up the work.</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-card">
              <h3>{group.title}</h3>
              <ul>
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
