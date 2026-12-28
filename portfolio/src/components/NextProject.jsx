import { nextProject } from '../data/projects.js';
import { useTilt } from '../hooks/usePointer.js';
import { artFor } from './ProjectArt.jsx';
import styles from './NextProject.module.css';

/** Closing link of a project page: a tilting portal into the next project. */
export default function NextProject({ project }) {
  const next = nextProject(project);
  const Art = artFor[next.slug];
  const tiltRef = useTilt(8);
  const titleId = `next-${next.slug}`;

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className="container">
        <a
          ref={tiltRef}
          href={next.href}
          className={`tilt ${styles.portal}`}
          aria-labelledby={titleId}
          aria-describedby={`${titleId}-sub`}
        >
          <div className={`tilt-body ${styles.body}`}>
            <div className={styles.art}>
              <Art />
            </div>
            <div className={styles.text}>
              <span className={styles.label}>
                Next project · {next.index}
              </span>
              <h2 id={titleId} className={styles.title}>
                {next.title}
              </h2>
              <p id={`${titleId}-sub`} className={styles.sub}>
                {next.subtitle}
              </p>
              <span className={styles.enter} aria-hidden="true">
                Enter <span className={styles.arrow}>→</span>
              </span>
            </div>
            <span className="tilt-glare" />
          </div>
        </a>
        <p className={styles.back}>
          <a href="/#work">← All projects</a>
        </p>
      </div>
    </section>
  );
}
