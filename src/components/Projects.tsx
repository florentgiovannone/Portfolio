import {
  bootcampProjects,
  earlierProjects,
  featuredProjects,
  type ProjectImage as ProjectImageType,
} from "../data/site";
import ProjectImage from "./ProjectImage";

type CaseStudy = {
  title: string;
  meta: string;
  problem: string;
  built: string;
  outcome: string;
  stack: string[];
  image: ProjectImageType | null;
  links: { label: string; href: string }[];
};

function ProjectCard({ project }: { project: CaseStudy }) {
  return (
    <article className="project">
      {project.image ? (
        <div className="project-media">
          <ProjectImage image={project.image} />
        </div>
      ) : null}
      <div className="project-copy">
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
          <div>
            <dt>Outcome</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>
        {project.links.length > 0 ? (
          <div className="project-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Selected work.</h2>
          <p>Production work, then an independent project.</p>
        </div>

        <div className="project-list">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="bootcamp">
          <div className="section-head">
            <p className="eyebrow">Bootcamp</p>
            <h3 className="bootcamp-heading">General Assembly.</h3>
            <p>Projects from the Software Engineering Immersive.</p>
          </div>

          <div className="project-list">
            {bootcampProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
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
                  <ProjectImage image={project.image} />
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.meta}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
