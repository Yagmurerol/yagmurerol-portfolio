import Image from "next/image";
import Link from "next/link";
import { Download, GraduationCap, Languages, LockKeyhole, Mail, MapPin, Network, ShieldCheck, Terminal, UsersRound } from "lucide-react";
import AccessDemo from "./access-demo";
import { getContent, type Lang } from "./content";
import { CopyEmail, MobileMenu, SetLang, ThemeButton } from "./controls";
import Projects from "./projects";
import SectionIcon from "./section-icon";
import TechIcon from "./tech-icon";

const programIcons = { community: UsersRound, security: ShieldCheck, lock: LockKeyhole, network: Network, terminal: Terminal };

const email = "yagmurerol57@gmail.com";
const github = "https://github.com/Yagmurerol";
const linkedin = "https://linkedin.com/in/ya%C4%9Fmur-erol-83847b33a";

function BrandIcon({ name }: { name: "github" | "linkedin" }) {
  const d = {
    github: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
    linkedin: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  }[name];
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Socials() {
  return (
    <ul className="socials">
      <li><a href={github} target="_blank" rel="noreferrer"><BrandIcon name="github" /> GitHub</a></li>
      <li><a href={linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" /> LinkedIn</a></li>
      <li><a href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> {email}</a></li>
    </ul>
  );
}

export default function Portfolio({ lang }: { lang: Lang }) {
  const t = getContent(lang);
  const other = lang === "tr" ? "en" : "tr";

  return (
    <div lang={lang} id="top">
      <SetLang lang={lang} />
      <a className="skip" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="#top">Yağmur Erol</a>
          <nav className="desktop-nav" aria-label={t.menu}>
            {t.nav.map(([href, text]) => <a key={href} href={href}><SectionIcon href={href} /> {text}</a>)}
          </nav>
          <div className="header-tools">
            <Link className="lang-link" href={other === "en" ? "/en" : "/"} lang={other} hrefLang={other}>{t.otherLang}</Link>
            <ThemeButton label={t.theme} />
            <MobileMenu items={t.nav} label={t.menu} />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-wall">
          <div className="hero wrap">
          <div className="hero-text">
            <h1><span>{t.hello}</span> Yağmur Erol</h1>
            <p className="role">{t.role}</p>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">{t.seeProjects}</a>
              <a className="button secondary" href={t.cvFile} download><Download size={16} aria-hidden="true" /> {t.cv}</a>
              <a className="button secondary" href="#contact">{t.contactMe}</a>
            </div>
            <Socials />
          </div>
          <div className="hanger">
            <svg className="cord" viewBox="0 0 320 130" aria-hidden="true">
              <path d="M160 0V62M160 62 44 130M160 62 276 130" />
              <circle cx="160" cy="62" r="6" />
            </svg>
            <figure className="portrait">
            <Image src="/profile.jpg" alt={t.photoAlt} width={710} height={794} sizes="(max-width: 800px) 256px, 288px" preload />
            <figcaption>
              <strong>Yağmur Erol</strong>
              {t.role}
            </figcaption>
            </figure>
          </div>
          </div>
        </section>

        <section id="about" className="wrap section about">
          <div className="about-text">
            <h2 className="with-icon"><SectionIcon href="#about" size={30} /> {t.about}</h2>
            {t.aboutText.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="facts">
            <svg className="string" viewBox="0 0 200 46" aria-hidden="true"><path d="M100 6 28 46M100 6l72 40" /><circle cx="100" cy="6" r="5" /></svg>
            <dl>
              <div>
                <dt><GraduationCap size={20} aria-hidden="true" /> {t.facts.education}</dt>
                <dd><strong>{t.facts.school}</strong>{t.facts.degree}</dd>
              </div>
              <div>
                <dt><MapPin size={20} aria-hidden="true" /> {t.facts.location}</dt>
                <dd><strong>{t.facts.city}</strong>{t.facts.country}</dd>
              </div>
              <div>
                <dt><Languages size={20} aria-hidden="true" /> {t.facts.languages}</dt>
                <dd>{t.facts.languageList.map(([name, level]) => <span key={name}><strong>{name}</strong>{level}</span>)}</dd>
              </div>
            </dl>
            <p className="open-to">{t.facts.openTo}</p>
          </div>
        </section>

        <section id="skills" className="gallery"><div className="wrap section">
          <h2 className="with-icon"><SectionIcon href="#skills" size={30} /> {t.skills}</h2>
          <div className="skills">
            {t.skillGroups.map(([name, items]) => (
              <div key={name}>
                <h3>{name}</h3>
                <ul>{items.map((i) => <li key={i}><TechIcon name={i} /> {i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div></section>

        <section id="experience">
          <div className="wrap section">
            <h2 className="with-icon"><SectionIcon href="#experience" size={30} /> {t.experience}</h2>
            <ol className="jobs">
              {t.experiences.map((job) => (
                <li key={job.company}>
                  <p className="job-date">{job.date}</p>
                  <div>
                    <h3>{job.company}</h3>
                    <p className="job-role">{job.role}, {job.badge}</p>
                    <p>{job.desc}</p>
                    <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="sub">{t.programs}</h3>
            <div className="line">
              <svg className="line-rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4Q500 84 1000 4" /></svg>
              <ul>
                {t.programList.map(([icon, name, role, date]) => {
                  const Icon = programIcons[icon as keyof typeof programIcons];
                  return (
                    <li key={name}>
                      <Icon size={26} aria-hidden="true" />
                      <strong>{name}</strong>
                      <span>{role}</span>
                      {date && <small>{date}</small>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <AccessDemo lang={lang} />

        <section id="projects" className="gallery"><div className="wrap section">
          <h2 className="with-icon"><SectionIcon href="#projects" size={30} /> {t.projects}</h2>
          <p className="lead">{t.projectsLead}</p>
          <Projects
            projects={t.projectList}
            labels={{ filterLabel: t.filterLabel, areas: t.areas, privateRepo: t.privateRepo, upcoming: t.upcoming }}
            counts={Array.from({ length: t.projectList.length + 1 }, (_, n) => t.count(n))}
          />
        </div></section>

      </main>

      <footer id="contact" className="contact">
        <div className="wrap section">
          <h2 className="with-icon"><SectionIcon href="#contact" size={30} /> {t.contact}</h2>
          <p className="lead">{t.contactDesc}</p>
          <a className="big-email" href={`mailto:${email}`}>{email}</a>
          <div className="actions">
            <CopyEmail email={email} labels={{ copy: t.copy, copied: t.copied, copyFailed: t.copyFailed }} />
            <a className="button secondary" href={t.cvFile} download><Download size={16} aria-hidden="true" /> {t.cv}</a>
            <a className="button secondary" href={linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" /> LinkedIn</a>
            <a className="button secondary" href={github} target="_blank" rel="noreferrer"><BrandIcon name="github" /> GitHub</a>
          </div>
          <p className="legal">© 2026 Yağmur Erol <a href="#top">{t.toTop}</a></p>
        </div>
      </footer>
    </div>
  );
}
