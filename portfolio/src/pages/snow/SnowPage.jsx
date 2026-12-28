import { PointList, ProjectFacts, Prose, SectionTitle, Shot, TagList } from '../../components/Content.jsx';
import NextProject from '../../components/NextProject.jsx';
import { SnowArt } from '../../components/ProjectArt.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { snowRemoval as project } from '../../data/projects.js';
import { usePointerParallax, useTilt } from '../../hooks/usePointer.js';
import styles from './SnowPage.module.css';

function Flake() {
  return (
    <svg className={styles.flakeIcon} viewBox="-12 -12 24 24" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} transform={`rotate(${angle})`} d="M0 0V-10M0 -6l-3 -3M0 -6l3 -3" />
      ))}
    </svg>
  );
}

function Hero() {
  const sceneRef = usePointerParallax();

  return (
    <section ref={sceneRef} className={styles.hero} aria-labelledby="project-title">
      <div className={styles.heroArt} style={{ viewTransitionName: 'vt-art-snow' }}>
        <SnowArt />
      </div>

      <div className={`container ${styles.heroText}`}>
        <p className="kicker">
          Project {project.index} · Client work · Front-end <span className={styles.badge}>{project.badge}</span>
        </p>
        <h1 id="project-title" className={styles.title} style={{ viewTransitionName: 'vt-title-snow' }}>
          {project.title}
        </h1>
        <p className={styles.subtitle}>{project.subtitle}</p>
        <p className={styles.summary}>{project.summary}</p>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <dl className={styles.stats}>
      {project.stats.map(({ value, label }) => (
        <div key={label} className={`reveal ${styles.stat}`}>
          <Flake />
          <dt className={styles.statValue}>{value}</dt>
          <dd className={styles.statLabel}>{label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Browser({ image, eager }) {
  const tiltRef = useTilt(5);
  return (
    <div ref={tiltRef} className="tilt reveal-depth">
      <div className="tilt-body">
        <Shot image={image} eager={eager} frameClassName={styles.browser}>
          <span className={styles.browserBar} aria-hidden="true">
            <i />
            <i />
            <i />
            <span>brilliantsnow.ca</span>
          </span>
        </Shot>
        <span className="tilt-glare" />
      </div>
    </div>
  );
}

function Gallery() {
  const [areas, mobile] = project.gallery;
  return (
    <div className={styles.gallery}>
      <Shot image={areas} className={styles.areas} frameClassName={styles.frost} />
      <Shot image={mobile} className={styles.phone} frameClassName={styles.phoneFrame} />
    </div>
  );
}

export default function SnowPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current="snow" />
      <main id="main" className={styles.page}>
        <Hero />

        {/* The body sits on fresh snow: a light theme with deeper magenta for contrast */}
        <div className={styles.snowfield}>
          <div className="container">
            <div className={styles.intro}>
              <ProjectFacts project={project} className={styles.facts} />
              <Stats />
            </div>

            <section className={styles.section} aria-label="Homepage screenshot">
              <Browser image={project.cover} eager />
            </section>

            <section className={`${styles.section} ${styles.split}`} aria-labelledby="brief-title">
              <div className={styles.stack}>
                <SectionTitle id="brief-title" kicker="The brief">
                  A promise in every <span className={styles.accent}>visit</span>
                </SectionTitle>
                <Prose paragraphs={project.brief} />
                <p className={styles.goal}>{project.goal}</p>
              </div>
              <div className={`reveal ${styles.iceCard}`}>
                <h3 className={styles.cardTitle}>What I delivered</h3>
                <PointList items={project.features} className={styles.points} />
              </div>
            </section>

            <section className={styles.section} aria-labelledby="gallery-title">
              <SectionTitle id="gallery-title" kicker="Coverage &amp; mobile">
                Every street, every screen
              </SectionTitle>
              <Gallery />
            </section>

            <section className={styles.section} aria-label="Quote form screenshot">
              <Browser image={project.quoteImage} />
            </section>

            <section className={`${styles.section} ${styles.split}`} aria-labelledby="tech-title">
              <div className={`reveal ${styles.iceCard}`}>
                <SectionTitle id="tech-title" kicker="Under the snow">
                  Technical details
                </SectionTitle>
                <PointList items={project.technical} className={styles.points} />
              </div>
              <div className={styles.stack}>
                <SectionTitle id="outcome-title" kicker="Outcome">
                  What it shows
                </SectionTitle>
                <Prose paragraphs={project.outcome} />
                <TagList items={project.stack} label="Brilliant Snow Removal tech stack" className={styles.tags} />
              </div>
            </section>
          </div>
        </div>

        <NextProject project={project} />
      </main>
      <SiteFooter />
    </>
  );
}
