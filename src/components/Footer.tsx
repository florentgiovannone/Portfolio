import { profile } from "../data/site";
import CvLink from "./CvLink";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2>Software that ships to live venues.</h2>
        <p className="footer-lead">
          {profile.name} — {profile.title}. {profile.location}.
        </p>
        <div className="footer-actions">
          <a className="btn btn-primary" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <CvLink className="btn btn-ghost" />
        </div>
        <div className="footer-base">
          <span>{profile.name}</span>
          <span>
            {profile.location} · {profile.workPattern}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
