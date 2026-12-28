import { artFor } from '../../components/ProjectArt.jsx';
import { SectionTitle, TagList } from '../../components/Content.jsx';
import { projects } from '../../data/projects.js';
import { useTilt } from '../../hooks/usePointer.js';
import { asset } from '../../utils/asset.js';
import styles from './Work.module.css';

/*
  Each project is a portal: a 3D card that tilts toward the pointer, with the
  screenshot floating in front of the project's themed art. Its art and title
  carry view-transition names that match the project page header, so the
  card morphs into the page when it opens.
*/
function Portal({ project, flip }) {
  const { slug, href, index, category, badge, title, subtitle, cover, overviewTags } = project;
  const Art = artFor[slug];
  const tiltRef = useTilt(7);
  const titleId = `portal-${slug}`;

  return (
    <li className="reveal-depth">
      <a
        ref={tiltRef}
        href={href}
        className={`tilt ${styles.portal}`}
        data-flip={flip || undefined}
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-sub`}
      >
        <div className={`tilt-body ${styles.card}`}>
          <div className={styles.visual} style={{ viewTransitionName: `vt-art-${slug}` }}>
            <Art />
          </div>

          {/* Projects without a screenshot let their artwork fill the card */}
          {cover && (
            <img
              className={styles.shot}
              src={asset(cover.src)}
              width={cover.width}
              height={cover.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
          )}

          <div className={styles.info}>
            <p className={styles.meta}>
              <span className={styles.index}>{index}</span>
              <span>{category}</span>
              <span className={styles.badge}>{badge}</span>
            </p>
            <h3 id={titleId} className={styles.title} style={{ viewTransitionName: `vt-title-${slug}` }}>
              {title}
            </h3>
            <p id={`${titleId}-sub`} className={styles.sub}>
              {subtitle}
            </p>
            <TagList items={overviewTags} label={`${title} technologies`} className={styles.tags} />
            <span className={styles.enter} aria-hidden="true">
              Enter project <span className={styles.arrow}>→</span>
            </span>
          </div>

          <span className="tilt-glare" />
        </div>
      </a>
    </li>
  );
}

export default function Work() {
  return (
    <section id="work" tabIndex={-1} className={styles.section} aria-labelledby="work-title">
      <div className="container">
        <div className={`reveal ${styles.head}`}>
          <SectionTitle id="work-title" kicker="Selected work">
            Four projects, <span className="sheen">four worlds</span>
          </SectionTitle>
          <p className={styles.lede}>
            Three full-stack systems I designed and built on my own (.NET and Python), and a website delivered to a
            paying client. Each has its own page, designed around what the project is about.
          </p>
        </div>

        <ol className={styles.list}>
          {projects.map((project, i) => (
            <Portal key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
