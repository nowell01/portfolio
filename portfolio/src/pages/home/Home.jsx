import { SectionTitle } from '../../components/Content.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { asset } from '../../utils/asset.js';
import { profile, skillGroups } from '../../data/profile.js';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.js';
import Hero from './Hero.jsx';
import Work from './Work.jsx';
import styles from './Home.module.css';

const allSkills = skillGroups.flatMap((group) => group.items);

function SkillTrack({ hidden }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {allSkills.map((skill, i) => (
        <li key={skill} className={styles.marqueeItem} data-outline={i % 2 === 1 || undefined}>
          {skill}
        </li>
      ))}
    </ul>
  );
}

function Skills() {
  return (
    <section id="skills" tabIndex={-1} className={styles.skills} aria-labelledby="skills-title">
      {/* Decorative: the same skills are listed in the groups below */}
      <div className={`marquee marquee-decor ${styles.marquee}`} aria-hidden="true">
        <SkillTrack />
        <SkillTrack hidden />
      </div>

      <div className="container">
        <SectionTitle id="skills-title" kicker="Skills" className="reveal">
          Tools I use <span className="sheen">in production</span>
        </SectionTitle>

        <div className={styles.groups}>
          {skillGroups.map(({ title, items }, i) => (
            <div key={title} className={`reveal ${styles.group}`}>
              <span className={styles.groupIndex} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { email, github, linkedin, location } = profile;
  const { copied, copy } = useCopyToClipboard();

  return (
    <section id="contact" tabIndex={-1} className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.contactScene} aria-hidden="true">
        <div className={styles.portalRing} />
        <div className={styles.portalRing} />
        <div className={styles.portalRing} />
      </div>

      <div className={`container ${styles.contactInner}`}>
        <p className="kicker">Contact</p>
        <h2 id="contact-title" className={`reveal ${styles.contactTitle}`}>
          Looking for a junior <span className="sheen">.NET full-stack</span> developer?
        </h2>
        <p className={styles.contactLede}>
          I’m based in {location} and open to full-time roles in the GTA. Email is the fastest way to reach me.
        </p>

        <div className={styles.emailCard}>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>
          <button type="button" className="btn btn-primary" onClick={() => copy(email)}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <span className="visually-hidden" role="status">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>

        <ul className={styles.contactLinks}>
          <li>
            <a className="btn" href={github.url} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a className="btn" href={linkedin.url} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a className="btn" href={asset('Oleksandr_Novytskyi_Resume.pdf')} download>
              Download CV
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current="home" />
      <main id="main">
        <Hero />
        <Work />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
