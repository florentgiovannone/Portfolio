import { useEffect, useState } from "react";
import { highlights, profile } from "../data/site";

const greetings = ["Hello World", "Bonjour le monde", "Hola Mundo"];

const steps = [
  { id: "listen", label: "Listen", detail: "Sit with the customer and get the real problem." },
  { id: "build", label: "Build", detail: "Turn that into a working product, not a slide." },
  { id: "deploy", label: "Deploy", detail: "Stay with the rollout until it holds in production." },
  { id: "support", label: "Support", detail: "Keep the conversation going after go-live." },
];

const chips = ["Python", "React", "SQL", "Cursor", "Copilot", "Claude"];

function Hero() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const greetingTimer = window.setInterval(() => {
      setGreetingIndex((value) => (value + 1) % greetings.length);
    }, 2200);

    return () => window.clearInterval(greetingTimer);
  }, []);

  useEffect(() => {
    if (paused) return undefined;

    const stepTimer = window.setInterval(() => {
      setActiveStep((value) => (value + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(stepTimer);
  }, [paused]);

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            {profile.location} · {profile.company}
          </p>
          <h1>
            Software that ships
            <em> with the customer.</em>
          </h1>
          <p className="hero-lead">
            I’m {profile.name}, {profile.role} in London. I build full-stack
            products and stay with them through deployment, integration, and the conversations
            that make a rollout succeed.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              See selected work
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
          <ul className="hero-links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
          </ul>
        </div>

        <aside className="play-card" aria-label="How I work with customers">
          <div className="play-card-top">
            <span className="live-dot" />
            Live rollout
          </div>
          <p className="play-hello">{greetings[greetingIndex]}</p>
          <p className="play-line">Let’s ship something people can actually use.</p>

          <div className="play-steps">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                className={index === activeStep ? "play-step is-active" : "play-step"}
                onClick={() => {
                  setPaused(true);
                  setActiveStep(index);
                }}
              >
                <span>0{index + 1}</span>
                {step.label}
              </button>
            ))}
          </div>

          <p className="play-detail">{steps[activeStep].detail}</p>

          <ul className="play-chips">
            {chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="wrap highlight-row">
        {highlights.map((item) => (
          <div key={item.label} className="highlight">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
