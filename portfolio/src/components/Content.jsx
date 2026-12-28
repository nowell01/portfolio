/*
  Small presentational pieces shared by the project pages. Each takes a
  className so a page can restyle it to its own theme.
*/
import { asset } from '../utils/asset.js';
import styles from './Content.module.css';

const cx = (...names) => names.filter(Boolean).join(' ');

/** Screenshot with an optional caption; width/height reserve space, so no layout shift. */
export function Shot({ image, eager = false, className, frameClassName, children }) {
  const { src, width, height, alt, caption } = image;
  return (
    <figure className={cx(styles.shot, className)}>
      <div className={cx(styles.frame, frameClassName)}>
        {children}
        <img
          src={asset(src)}
          width={width}
          height={height}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
        />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

export function TagList({ items, label, className }) {
  return (
    <ul className={cx(styles.tags, className)} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Bold lead phrase, then the sentence. */
export function PointList({ items, className }) {
  return (
    <ul className={cx(styles.points, className)}>
      {items.map(({ verb, text }) => (
        <li key={verb}>
          <strong>{verb}</strong> {text}
        </li>
      ))}
    </ul>
  );
}

export function Prose({ paragraphs, className }) {
  return (
    <div className={cx(styles.prose, className)}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

/** API route table: method, path and purpose. */
export function EndpointTable({ endpoints, caption, className }) {
  return (
    <div className={cx(styles.tableWrap, className)}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Route</th>
            <th scope="col">Purpose</th>
          </tr>
        </thead>
        <tbody>
          {endpoints.map(({ method, path, description }) => (
            <tr key={`${method} ${path}`}>
              <td>
                <span className={styles.method} data-method={method}>
                  {method}
                </span>
              </td>
              <td>
                <code>{path}</code>
              </td>
              <td>{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** "Live" and "Code" links plus the role, as a definition list. */
export function ProjectFacts({ project, className }) {
  return (
    <dl className={cx(styles.facts, className)}>
      {project.links.map(({ label, text, url }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <a href={url} target="_blank" rel="noreferrer">
              {text} <span aria-hidden="true">↗</span>
            </a>
          </dd>
        </div>
      ))}
      <div>
        <dt>Role</dt>
        <dd>{project.role}</dd>
      </div>
    </dl>
  );
}

/** Section title with a kicker line above it. */
export function SectionTitle({ id, kicker, children, className }) {
  return (
    <div className={cx(styles.sectionTitle, className)}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{children}</h2>
    </div>
  );
}
