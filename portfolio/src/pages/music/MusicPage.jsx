import { ProjectFacts, Prose, SectionTitle, TagList } from '../../components/Content.jsx';
import NextProject from '../../components/NextProject.jsx';
import { MusicArt } from '../../components/ProjectArt.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { mvcMusic as project } from '../../data/projects.js';
import { usePointerParallax, useTilt } from '../../hooks/usePointer.js';
import styles from './MusicPage.module.css';

/** Wraps the first occurrence of `code` inside `text` in a <code> element. */
function withInlineCode(text, code) {
  if (!code || !text.includes(code)) return text;
  const [before, ...rest] = text.split(code);
  return (
    <>
      {before}
      <code>{code}</code>
      {rest.join(code)}
    </>
  );
}

function Hero() {
  const sceneRef = usePointerParallax();

  return (
    <section ref={sceneRef} className={styles.hero} aria-labelledby="project-title">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <p className="kicker">Project {project.index} · Full-stack · College</p>
          <h1 id="project-title" className={styles.title} style={{ viewTransitionName: 'vt-title-music' }}>
            {project.title}
          </h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.summary}>{project.summary}</p>
          <ProjectFacts project={project} className={styles.facts} />
        </div>

        <div className={styles.turntable} style={{ viewTransitionName: 'vt-art-music' }}>
          <MusicArt className={styles.turntableArt} />
          <div className={styles.nowPlaying} aria-hidden="true">
            <span className={styles.playIcon} />
            <span>
              <b>Now playing</b> MVC Music Collection · Side A
            </span>
            <span className={styles.progress}>
              <i />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Decorative level meter heights for each stat card */
const METER = [30, 55, 80, 62, 92, 70, 45, 85, 58, 38];

function Stats() {
  return (
    <section className={styles.statsSection} aria-label="Key figures">
      <dl className={`container ${styles.stats}`}>
        {project.stats.map(({ value, label }, s) => (
          <div key={label} className={`reveal ${styles.stat}`}>
            <span className={styles.meter} aria-hidden="true">
              {METER.map((h, i) => (
                <i key={i} style={{ '--h': `${(h + s * 17) % 90 + 10}%`, '--i': i }} />
              ))}
            </span>
            <dt className={styles.statValue}>{value}</dt>
            <dd className={styles.statLabel}>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function LinerNotes() {
  const tiltRef = useTilt(8);

  return (
    <section className={styles.section} aria-labelledby="notes-title">
      <div className={`container ${styles.notesGrid}`}>
        <div className={styles.notesText}>
          <SectionTitle id="notes-title" kicker="Liner notes">
            Who played <span className="sheen">what</span>, and for how much
          </SectionTitle>
          <Prose paragraphs={project.brief} />
        </div>

        {/* An album sleeve; the record slides out of it as the section scrolls into view */}
        <div ref={tiltRef} className={`tilt ${styles.sleeveWrap}`} aria-hidden="true">
          <div className={`tilt-body ${styles.sleeveBody}`}>
            <div className={styles.sleeveRecord}>
              <span className={styles.sleeveLabel} />
            </div>
            <div className={styles.sleeve}>
              <span className={styles.sleeveTitle}>
                MVC
                <br />
                Music
              </span>
              <span className={styles.sleeveFoot}>Collection · {project.index}</span>
            </div>
            <span className="tilt-glare" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Tracklist() {
  let number = 0;

  return (
    <section className={styles.section} aria-labelledby="tracks-title">
      <div className="container">
        <SectionTitle id="tracks-title" kicker="Tracklist">
          What it does
        </SectionTitle>
        <div className={styles.sides}>
          {project.sides.map((side) => (
            <div key={side.name} className={`reveal ${styles.side}`}>
              <h3 className={styles.sideName}>{side.name}</h3>
              <ol className={styles.tracks}>
                {side.tracks.map(({ title, text, tag }) => {
                  number += 1;
                  return (
                    <li key={title} className={styles.trackRow}>
                      <span className={styles.trackNo} aria-hidden="true">
                        {String(number).padStart(2, '0')}
                      </span>
                      <span className={styles.trackPlaying} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <p className={styles.trackText}>
                        <strong>{title}:</strong> {text}
                      </p>
                      <span className={styles.trackTag}>{tag}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MixingBoard() {
  const { names, rows, note } = project.roles;

  return (
    <section className={styles.section} aria-labelledby="roles-title">
      <div className="container">
        <SectionTitle id="roles-title" kicker="Mixing board">
          Five roles, one sign-in
        </SectionTitle>
        <div className={`reveal ${styles.board}`}>
          <div className={styles.boardScroll}>
            <table className={styles.matrix}>
              <caption className="visually-hidden">Which role can do what in MVC Music Collection</caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  {names.map((name) => (
                    <th key={name} scope="col">
                      <span className={styles.knob} aria-hidden="true" />
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ area, access }) => (
                  <tr key={area}>
                    <th scope="row">{area}</th>
                    {access.map((on, i) => (
                      <td key={names[i]}>
                        <span className={styles.led} data-on={on === 1 || undefined} aria-hidden="true" />
                        <span className="visually-hidden">{on ? 'Yes' : 'No'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.boardNote}>{note}</p>
        </div>
      </div>
    </section>
  );
}

const KIND = { 'one-to-many': '1 → many', optional: '0..1 → many', 'zero-or-one': '1 → 0..1' };

function PatchBay() {
  return (
    <section className={styles.section} aria-labelledby="model-title">
      <div className="container">
        <SectionTitle id="model-title" kicker="Patch bay · data model">
          Everything is <span className="sheen">wired together</span>
        </SectionTitle>
        <ul className={styles.patches}>
          {project.model.map(({ from, to, kind, label }, i) => (
            <li key={`${from}-${to}`} className={`reveal ${styles.patch}`} style={{ '--i': i }}>
              <span className={styles.jack}>{from}</span>
              <span className={styles.cable} aria-hidden="true">
                <i />
              </span>
              <span className={styles.relation}>
                {label} <small>{KIND[kind]}</small>
              </span>
              <span className={styles.cable} aria-hidden="true">
                <i />
              </span>
              <span className={styles.jack}>{to}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Engineering() {
  return (
    <section className={styles.section} aria-labelledby="eng-title">
      <div className="container">
        <SectionTitle id="eng-title" kicker="Bonus tracks">
          Problems I solved
        </SectionTitle>
        <ul className={styles.challenges}>
          {project.challenges.map(({ title, text, code }, i) => (
            <li key={title} className={`reveal ${styles.challenge}`}>
              <span className={styles.bonus} aria-hidden="true">
                Bonus {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.challengeTitle}>{title}</h3>
              <p>{withInlineCode(text, code)}</p>
            </li>
          ))}
        </ul>

        <div className={styles.stackBlock}>
          <SectionTitle id="stack-title" kicker="Credits">
            Tech stack
          </SectionTitle>
          <TagList items={project.stack} label="MVC Music Collection tech stack" className={styles.stack} />
        </div>
      </div>
    </section>
  );
}

export default function MusicPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current="music" />
      <main id="main" className={styles.page}>
        <Hero />
        <Stats />
        <LinerNotes />
        <Tracklist />
        <MixingBoard />
        <PatchBay />
        <Engineering />
        <NextProject project={project} />
      </main>
      <SiteFooter />
    </>
  );
}
