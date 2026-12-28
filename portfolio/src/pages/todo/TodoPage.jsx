import { EndpointTable, ProjectFacts, SectionTitle, Shot, TagList } from '../../components/Content.jsx';
import NextProject from '../../components/NextProject.jsx';
import { TodoArt } from '../../components/ProjectArt.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { todoApp as project } from '../../data/projects.js';
import { usePointerParallax, useTilt } from '../../hooks/usePointer.js';
import styles from './TodoPage.module.css';

function CheckBox({ className = '' }) {
  return (
    <svg className={`${styles.check} ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <path d="M7 12.5l3.2 3.2L17 8.8" pathLength="1" />
    </svg>
  );
}

function Hero() {
  const sceneRef = usePointerParallax();

  return (
    <section ref={sceneRef} className={styles.hero} aria-labelledby="project-title">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <p className="kicker">Project {project.index} · Full-stack · Python</p>
          <h1 id="project-title" className={styles.title} style={{ viewTransitionName: 'vt-title-todo' }}>
            {project.title}
          </h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.summary}>{project.summary}</p>
          <ProjectFacts project={project} className={styles.facts} />
        </div>

        <div className={styles.appWindow} style={{ viewTransitionName: 'vt-art-todo' }}>
          <div className={styles.appBar} aria-hidden="true">
            <span>My todos</span>
            <span className={styles.appTabs}>
              <b>All</b> Active Done
            </span>
          </div>
          <TodoArt className={styles.appArt} />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className={styles.statsSection} aria-label="Key figures">
      <dl className={`container ${styles.stats}`}>
        {project.stats.map(({ value, label }) => (
          <div key={label} className={`reveal ${styles.stat}`}>
            <CheckBox className={styles.statCheck} />
            <dt className={styles.statValue}>{value}</dt>
            <dd className={styles.statLabel}>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Cover() {
  const tiltRef = useTilt(5);
  return (
    <section className={styles.coverSection} aria-label="App screenshot">
      <div className={`container ${styles.coverWrap}`}>
        <div ref={tiltRef} className="tilt reveal-depth">
          <div className="tilt-body">
            <Shot image={project.cover} eager frameClassName={styles.coverFrame} />
            <span className="tilt-glare" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Brief() {
  return (
    <section className={styles.section} aria-labelledby="brief-title">
      <div className={`container ${styles.briefGrid}`}>
        <article className={`reveal ${styles.note}`}>
          <span className={styles.pin} aria-hidden="true" />
          <h2 id="brief-title" className={styles.noteTitle}>
            Why I built it
          </h2>
          {project.brief.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className={styles.goal}>{project.goal}</p>
        </article>

        <div className={styles.checklistWrap}>
          <SectionTitle id="features-title" kicker="Feature list">
            What it does
          </SectionTitle>
          {/* Each box ticks as its row scrolls into view; without motion they are all ticked */}
          <ul className={styles.checklist} aria-labelledby="features-title">
            {project.features.map(({ verb, text }) => (
              <li key={verb} className={styles.checkItem}>
                <CheckBox />
                <p>
                  <strong>{verb}</strong> {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Column({ title, count, children, tone }) {
  return (
    <div className={`reveal ${styles.column}`} data-tone={tone}>
      <h3 className={styles.columnTitle}>
        {title}
        <span className={styles.count}>
          {count}
          <span className="visually-hidden"> cards</span>
        </span>
      </h3>
      <ul className={styles.cards}>{children}</ul>
    </div>
  );
}

function Card({ lead, children }) {
  return (
    <li className={styles.card}>
      <span className={styles.grip} aria-hidden="true" />
      <p>
        {lead && <strong>{lead}</strong>} {children}
      </p>
    </li>
  );
}

function Board() {
  return (
    <section className={styles.section} aria-labelledby="board-title">
      <div className="container">
        <SectionTitle id="board-title" kicker="Project board">
          How it’s <span className="sheen">built</span>
        </SectionTitle>
        <div className={styles.board}>
          <Column title="How it works" count={project.technical.length}>
            {project.technical.map(({ verb, text }) => (
              <Card key={verb} lead={verb}>
                {text}
              </Card>
            ))}
          </Column>
          <Column title="Testing & DevOps" count={project.testing.length}>
            {project.testing.map(({ verb, text }) => (
              <Card key={verb} lead={verb}>
                {text}
              </Card>
            ))}
          </Column>
          <Column title="Done: what it shows" count={project.outcome.length} tone="done">
            {project.outcome.map((paragraph) => (
              <Card key={paragraph}>{paragraph}</Card>
            ))}
          </Column>
        </div>
      </div>
    </section>
  );
}

function Api() {
  return (
    <section className={styles.section} aria-labelledby="api-title">
      <div className={`container ${styles.apiGrid}`}>
        <div className={styles.apiCol}>
          <SectionTitle id="api-title" kicker="Interface">
            REST API
          </SectionTitle>
          <EndpointTable endpoints={project.endpoints} caption="Todo app API endpoints" className={styles.table} />
        </div>
        <div className={styles.apiCol}>
          <SectionTitle id="stack-title" kicker="Tools">
            Tech stack
          </SectionTitle>
          <TagList items={project.stack} label="Todo app tech stack" className={styles.stack} />
        </div>
      </div>
    </section>
  );
}

export default function TodoPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current="todo" />
      <main id="main" className={styles.page}>
        <Hero />
        <Stats />
        <Cover />
        <Brief />
        <Board />
        <Api />
        <NextProject project={project} />
      </main>
      <SiteFooter />
    </>
  );
}
