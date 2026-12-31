import { asset } from '../../utils/asset.js';
import { profile } from '../../data/profile.js';
import { usePointerParallax } from '../../hooks/usePointer.js';
import Boat from './Boat.jsx';
import MoonSea from './MoonSea.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const { name, role, stack, location, education, cardSummary, currentJob } = profile;
  const [first, last] = name.split(' ');
  const heroRef = usePointerParallax();

  return (
    <section id="top" ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <MoonSea heroRef={heroRef} />

      {/* The name sits in the sky, the details on the water; the horizon between them stays clear */}
      <div className={`container ${styles.content}`}>
        <div className={styles.sky}>
          <h1 id="hero-title" className={styles.name}>
            <span>{first}</span> <span>{last}</span>
          </h1>
        </div>

        <div className={styles.water}>
          <p className={styles.role}>
            {role} <span className={styles.stack}>{stack.join(' · ')}</span>
          </p>

          <p className={styles.lede}>
            {cardSummary.role} at <strong>{currentJob.company}</strong>. I build systems end to end and ship
            them: two are <strong>live in production</strong>.
          </p>

          <div className={styles.actions}>
            <a className="btn btn-primary" href="#work">
              Explore the work{' '}
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a className={`btn ${styles.ghost}`} href={asset('Oleksandr_Novytskyi_Resume.pdf')} download>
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
              <dt>Graduated</dt>
              <dd>{education.graduation}</dd>
            </div>
          </dl>
        </div>
      </div>

      <Boat />
    </section>
  );
}
