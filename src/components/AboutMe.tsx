import { capabilities } from "../data/site";

function AboutMe() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <h2>An engineer who can sit with the customer and still ship the code.</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I moved into software after running restaurants in London, including Fortnum &amp;
              Mason at the Royal Exchange. That work was stakeholder management under pressure:
              understand the brief, protect the operation, and make the experience hold.
            </p>
            <p>
              At A Bet A Technology I now lead IT deployment, own product decisions, and build in
              Python, React, TypeScript, and Nuxt. The through-line is the same. Get close to the
              problem, make the technical path clear, and stay until it is live.
            </p>
            <p>
              That is the shape of forward-deployed and sales engineering work. For data-facing
              roles, the foundation is practical: Python, SQL, PostgreSQL, and the data models
              behind products people actually use. I work in English, French, and Spanish.
            </p>
          </div>

          <dl className="about-facts">
            <div>
              <dt>Now</dt>
              <dd>Head of IT Deployment at A Bet A Technology</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Customer rollouts, product ownership, full-stack delivery</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>General Assembly Software Engineering Immersive, 2024</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>English, French, Spanish</dd>
            </div>
          </dl>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <article key={item.title} className="capability">
              <span>{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
