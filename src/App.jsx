import { useEffect, useState } from "react";
import { profile, skills, education, certifications, internships, projects } from "./data.js";

const SECTIONS = ["About", "Skills", "Internships", "Projects", "Resume", "Contact"];
const fromHash = () => {
  const h = decodeURIComponent(window.location.hash.slice(1));
  return SECTIONS.find((s) => s.toLowerCase() === h.toLowerCase()) || "About";
};

function About() {
  return (
    <>
      <h1 className="name">{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <p className="lead">{profile.intro}</p>
      {profile.about.map((p, i) => <p key={i} className="body">{p}</p>)}
      <div className="actions">
        <a className="btn primary" href={profile.github} target="_blank" rel="noreferrer">GitHub profile</a>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">View resume</a>
      </div>
    </>
  );
}

function Skills() {
  return (
    <>
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skill-row">
            <dt>{s.group}</dt>
            <dd>{s.items.map((i) => <span key={i} className="chip">{i}</span>)}</dd>
          </div>
        ))}
      </dl>
      <h3 className="sub">Education</h3>
      <ul className="plain">
        {education.map((e) => (
          <li key={e.title}><strong>{e.title}</strong>, {e.where}. {e.period}, {e.note}</li>
        ))}
      </ul>
      <h3 className="sub">Certifications</h3>
      <ul className="plain">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}

function Internships() {
  return (
    <>
      <h2>Internships</h2>
      <ol className="timeline">
        {internships.map((x) => (
          <li key={x.company}>
            <h3>{x.role}, {x.company}</h3>
            <p className="period">{x.period}</p>
            <p className="body">{x.summary}</p>
            <ul>{x.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </>
  );
}

function Projects() {
  return (
    <>
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.name} className="project">
            <h3>{p.name}</h3>
            <p className="body">{p.blurb}</p>
            <p className="stack">{p.stack.join(", ")}</p>
            {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">View code on GitHub</a>}
          </article>
        ))}
      </div>
      <p className="body more">More projects are on <a href={profile.github} target="_blank" rel="noreferrer">my GitHub profile</a>.</p>
    </>
  );
}

function Resume() {
  return (
    <>
      <h2>Resume</h2>
      <p className="body">Read it in the browser or save a copy.</p>
      <div className="actions">
        <a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer">Open resume</a>
        <a className="btn" href={profile.resume} download="Likitha_Nandini_Resume.pdf">Download PDF</a>
      </div>
      <iframe className="pdf" src={profile.resume} title="Resume preview" />
    </>
  );
}

function Contact() {
  return (
    <>
      <h2>Contact</h2>
      <p className="body">I'm open to backend and AI roles. Email is the quickest way to reach me.</p>
      <ul className="contact">
        <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace("https://www.", "")}</a></li>
        <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace("https://", "")}</a></li>
      </ul>
    </>
  );
}

const VIEWS = { About, Skills, Internships, Projects, Resume, Contact };

export default function App() {
  const [active, setActive] = useState(fromHash);
  useEffect(() => {
    const on = () => setActive(fromHash());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  useEffect(() => { document.title = `${active} | ${profile.name}`; window.scrollTo(0, 0); }, [active]);
  const View = VIEWS[active];
  return (
    <div className="shell">
      <header className="side">
        <a className="brand" href="#about">{profile.name}</a>
        <nav aria-label="Sections">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} aria-current={s === active ? "page" : undefined}>{s}</a>
          ))}
        </nav>
      </header>
      <main className="main" key={active}><View /></main>
    </div>
  );
}
