import { bootcampProjects, earlierProjects, showcaseProjects } from "../data/site";
import ProjectImage from "./ProjectImage";
import Reveal from "./Reveal";
import SsbtShowcase from "./SsbtShowcase";

function Projects() {
  return (
    <>
      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Selected work</p>
            <h2>Selected work.</h2>
            <p>Production platform and independent work.</p>
          </div>

          <SsbtShowcase />

          <div className="project-list">
            {showcaseProjects.map((project) => (
              <Reveal key={project.title}>
                <article className="project">
                  <div className="project-media">
                    <ProjectImage image={project.image} />
                  </div>
                  <div className="project-copy">
                    <p className="eyebrow">{project.meta}</p>
                    <h3>{project.title}</h3>
                    <p>{project.outcome}</p>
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bootcamp" id="bootcamp">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Bootcamp projects</p>
            <h2>Bootcamp projects.</h2>
            <p>General Assembly, Jan–Apr 2024</p>
          </div>

          <div className="bootcamp-list">
            {bootcampProjects.map((project) => (
              <Reveal key={project.title}>
                <article className="bootcamp-card">
                  <div className="bootcamp-media">
                    <ProjectImage
                      image={project.image}
                      sizes="(min-width: 1024px) 480px, calc(100vw - 40px)"
                    />
                  </div>
                  <div className="bootcamp-copy">
                    <p className="eyebrow">{project.meta}</p>
                    <h3>{project.title}</h3>
                    <dl className="case-study">
                      <div>
                        <dt>Problem</dt>
                        <dd>{project.problem}</dd>
                      </div>
                      <div>
                        <dt>What I built</dt>
                        <dd>{project.built}</dd>
                      </div>
                      <div>
                        <dt>Stack</dt>
                        <dd>
                          <ul className="chip-row">
                            {project.stack.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    </dl>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="earlier">
            <h3 className="earlier-heading">Earlier bootcamp work</h3>
            <div className="earlier-list">
              {earlierProjects.map((project) => (
                <a
                  key={project.title}
                  className="earlier-card"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ProjectImage image={project.image} sizes="96px" />
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.meta}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;
