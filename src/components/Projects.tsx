import { earlierProjects, featuredProjects } from "../data/site";

function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Products with users, data, and a path to production.</h2>
        </div>

        <div className="project-list">
          {featuredProjects.map((project, index) => (
            <article key={project.title} className={index % 2 === 1 ? "project is-reverse" : "project"}>
              <div className="project-media">
                <img src={project.image} alt={`${project.title} screenshot`} />
              </div>
              <div className="project-copy">
                <p className="eyebrow">{project.meta}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className="chip-row">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="earlier">
          <p className="eyebrow">Earlier builds</p>
          <div className="earlier-grid">
            {earlierProjects.map((project) => (
              <a
                key={project.title}
                className="earlier-card"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                <img src={project.image} alt={`${project.title} screenshot`} />
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.meta}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
