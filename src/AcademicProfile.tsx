import cvTR from './cv-tr.json';
import {Service, Timeline, WorkNav} from './AcademicWork';
import { EqualLandCard } from './EqualLand';
import cvSections from './cv-content.json';
import { useEffect, useState } from 'react';
import { availability, biography, contactEmail, cvUrl, identity, legalQualification, profileLinks, projects, researchPractice, writingProject, musicInterests } from './profile';

export function ThemeToggle({tr=false}:{tr?:boolean}) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      setTheme(saved === 'dark' || (saved !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
    } catch { setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  return <button type="button" className="theme-toggle" aria-label={tr?(theme==='dark'?'Açık temaya geç':'Koyu temaya geç'):theme === 'dark' ? 'Use light mode' : 'Use dark mode'} onClick={() => {
    const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* Theme works without storage. */ }
  }}>{theme === 'dark' ? '☀' : '☾'}</button>;
}

export function ProfileLinks() {
  return <ul className="profile-links" aria-label="Academic profiles">{profileLinks.map(({ label, url }) => <li key={label}>{url ? <a href={url}>{label}{label === 'ORCID' && <span className="orcid-number"> 0000-0002-8271-129X</span>} <span aria-hidden="true">↗</span></a> : <span className="pending-profile">{label}<small>Awaiting verified link</small></span>}</li>)}</ul>;
}

export function AcademicHero() {
  return <section className="academic-hero" aria-labelledby="profile-name">
    <div className="identity-block">
      <h1 id="profile-name">Kenan Çolak<span className="name-rule" aria-hidden="true" /></h1>
      <p className="hero-subtitle">Urban climate and planning</p>
      <p className="research-identity">{identity}</p>
      <div className="profile-actions">
        <a className="primary-action" href="/research/">View Research</a>
        {cvUrl && <a className="secondary-action" href={cvUrl} download>Download CV</a>}
      </div>
    </div>
    <EqualLandCard featured />
    <div className="hero-profile-links"><ProfileLinks /></div>
  </section>;
}

export function ProjectCards({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return <div className="academic-projects">{projects.map((project, index) => <article id={project.id} key={project.id} className="project-card" data-status={project.category}>
    <div className="project-topline"><span className="project-index">0{index + 1}</span><span className="project-status">{project.status}</span></div>
    <Heading><a href={`/research/#${project.id}`}>{project.title}</a></Heading>
    <dl><dt>Question</dt><dd>{project.question}</dd><dt>Study area</dt><dd>{project.area}</dd><dt>Data and methods</dt><dd>{project.id === 'antalya' ? <>{project.methods.replace(' (see Methods).', '')} (<a href="/methods/">see Methods</a>).</> : project.methods}</dd></dl>
    {project.publicationUrl && <p className="project-publication"><a className="text-link" href={project.publicationUrl}>Read the Urban Climate article →</a></p>}
  </article>)}</div>;
}

function AcademicCredentials() {
  return <>
    <section aria-labelledby="research-practice"><h2 id="research-practice">Research and professional practice</h2><p>{researchPractice}</p></section>
    <section aria-labelledby="legal-qualification"><h2 id="legal-qualification">Legal qualification</h2><p>{legalQualification}</p></section>
    <section aria-labelledby="writing-project"><h2 id="writing-project">Emerging writing project</h2><p>{writingProject}</p></section>
    <section aria-labelledby="music-interests"><h2 id="music-interests">Music and cultural interests</h2><p>{musicInterests}</p></section>
  </>;
}

export function AcademicAbout({tr}:{tr:boolean}) {
  return <><header className="page-intro"><p className="eyebrow">About</p><h1>Kenan Çolak</h1><p>Urban and regional planner and urban climate researcher.</p></header><WorkNav tr={tr}/><div className="prose-page"><p>{biography}</p><Timeline tr={tr}/><Service tr={tr}/><AcademicCredentials /><p><a className="text-link" href="/cv/">{tr?"Özgeçmiş":"Curriculum vitae"}</a></p><h2>Academic collaboration</h2><p>{availability}</p><a className="text-link" href="/contact/">Contact →</a><h2>About the notes</h2><p>An independent research and science communication project created by Kenan Çolak.</p><a className="text-link" href="/notes/">Explore the notes →</a></div></>;
}

type CVItem = (typeof cvSections)[number]['items'][number];

function CVItems({ items }: { items: CVItem[] }) {
  const blocks: (CVItem | CVItem[])[] = [];
  for (const item of items) {
    const previous = blocks[blocks.length - 1];
    if (item.kind === 'bullet') {
      if (Array.isArray(previous)) previous.push(item);
      else blocks.push([item]);
    } else blocks.push(item);
  }
  return blocks.map((item, index) => {
    if (Array.isArray(item)) return <ul key={index}>{item.map(bullet => <li key={bullet.text}>{bullet.text}</li>)}</ul>;
    if (item.kind === 'heading') return <h3 key={index}>{item.text}</h3>;
    if (item.kind === 'entry') return <div className="cv-entry" key={index}><p><strong>{item.text}</strong></p>{item.detail && <p className="cv-detail">{item.detail}</p>}</div>;
    const doi = item.text.match(/https:\/\/doi\.org\/\S+$/)?.[0];
    return <p key={index}>{doi ? <>{item.text.slice(0, -doi.length)}<a href={doi} style={{overflowWrap:'anywhere'}}>{doi}</a></> : item.text}</p>;
  });
}

export function CVPage({tr}:{tr:boolean}) {
  return <><header className="page-intro"><p className="eyebrow">{tr?"Akademik profil":"Academic profile"}</p><h1>{tr?"Özgeçmiş":"Curriculum vitae"}</h1><p>{tr?"Son güncelleme · Aralık 2026":"Updated December 2026"}</p></header><div className="prose-page cv-page">
    {cvUrl && <a className="primary-action" href={tr?"/files/Kenan_Colak_CV_TR.pdf":cvUrl} download>{tr?"Özgeçmişi indir":"Download CV"}</a>}
    <WorkNav tr={tr}/>
    {(tr?cvTR:cvSections).map(section => <section key={section.title} aria-labelledby={`cv-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
      <h2 id={`cv-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{section.title}</h2>
      <CVItems items={section.items} />
    </section>)}
  </div></>;
}

export function ContactPage() {
  return <><header className="page-intro"><p className="eyebrow">Contact</p><h1>Academic collaboration</h1><p>{availability}</p></header><div className="prose-page">{contactEmail ? <a className="primary-action" href={`mailto:${contactEmail}`}>{contactEmail}</a> : <p className="content-pending">A direct academic contact address will be added once confirmed.</p>}<h2>Academic profiles</h2><ProfileLinks /></div></>;
}
