import { profile } from "../data/site";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>If the role needs someone who can build it and explain it, let’s talk.</h2>
          <p>
            Open to forward-deployed engineering, sales engineering, and data-facing software
            roles in London.
          </p>
        </div>
        <div className="footer-actions">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>{profile.name}</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}

export default Footer;
