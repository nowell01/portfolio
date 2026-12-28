import master_cv from '../../data/master_cv.pdf';
import { coreSkills, profile } from '../../data/profile.js';
import { usePointerParallax } from '../../hooks/usePointer.js';
import styles from './Hero.module.css';

export default function Hero() {
  const { name, role, stack, location, education, cardSummary } = profile;
  const [first, last] = name.split(' ');
  const sceneRef = usePointerParallax();

  return (
    <section id="top" ref={sceneRef} className={styles.hero} aria-labelledby="hero-title">
      {/* Layers at different depths: they shift with the pointer and drift apart on scroll */}
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.orbA} />
        <div className={styles.orbB} />
        <div className={styles.ring} />
        <div className={styles.floorWrap}>
          <div className={styles.floor} />
        </div>
        <div className={styles.horizon} />
      </div>

      <ul className={styles.chips} aria-hidden="true">
        {coreSkills.map(({ name: skill }, i) => (
          <li key={skill} className={styles.chip} style={{ '--i': i }}>
            {skill}
          </li>
        ))}
      </ul>

      <div className={`container ${styles.content}`}>
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          Open to full-time roles in the GTA
        </p>

        <h1 id="hero-title" className={styles.name}>
          <span data-text={first}>{first}</span>
          <span data-text={last}>{last}</span>
        </h1>

        <p className={styles.role}>
          {role} <span aria-hidden="true">/</span> <span className={styles.stack}>{stack.join(' · ')}</span>
        </p>

        <p className={styles.lede}>
          {education.program} student at <strong>{education.school}</strong>, graduating {education.graduation}. I
          build systems end to end and ship them: three of them are <strong>live in production</strong>, and each one
          has its own page below.
        </p>

        <div className={styles.actions}>
          <a className="btn btn-primary" href="#work">
            Explore the work <span className="arrow" aria-hidden="true">↓</span>
          </a>
          <a className="btn" href={master_cv} download="master_cv.pdf">
            Download CV
          </a>
        </div>

        <dl className={styles.meta}>
          <div>
            <dt>Based in</dt>
            <dd>{location}</dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>
              {cardSummary.experience} · {cardSummary.role}
            </dd>
          </div>
          <div>
            <dt>Graduating</dt>
            <dd>{education.graduation}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
