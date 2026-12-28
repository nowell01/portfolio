import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import styles from './SiteHeader.module.css';

function MotionToggle() {
  const [on, setOn] = useState(() => document.documentElement.dataset.motion !== 'off');

  const toggle = () => {
    const next = on ? 'off' : 'on';
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem('motion', next);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    setOn(!on);
  };

  // The label says what pressing does, so no aria-pressed (it would read as a pressed "Play")
  return (
    <button type="button" className={styles.motion} onClick={toggle}>
      <span className={styles.motionIcon} data-on={on} aria-hidden="true" />
      {on ? 'Pause motion' : 'Play motion'}
    </button>
  );
}

/**
 * Site header. On the home page the links jump to sections and highlight the
 * one in view; on a project page they lead back home, and the numbered
 * links switch between projects.
 */
export default function SiteHeader({ current = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const onHome = current === 'home';
  const activeId = useActiveSection(onHome ? navLinks.map((link) => link.id) : []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false);
    const desktop = window.matchMedia('(min-width: 900px)');
    const onResize = (event) => event.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="/" className={styles.brand} aria-current={onHome ? 'page' : undefined}>
          <span className={styles.mark} aria-hidden="true">
            ON
          </span>
          <span className={styles.brandName}>{profile.name}</span>
        </a>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.menuIcon} data-open={menuOpen} aria-hidden="true" />
        </button>

        <nav id="site-nav" className={styles.nav} data-open={menuOpen} aria-label="Main">
          <ul className={styles.links}>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={onHome ? `#${id}` : `/#${id}`}
                  className={styles.link}
                  aria-current={onHome && activeId === id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <ul className={styles.projects} aria-label="Projects">
            {projects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.href}
                  className={styles.projectLink}
                  data-theme={project.slug}
                  aria-current={current === project.slug ? 'page' : undefined}
                  title={project.title}
                >
                  <span aria-hidden="true">{project.index}</span>
                  <span className="visually-hidden">{project.title}</span>
                </a>
              </li>
            ))}
          </ul>

          <MotionToggle />
        </nav>
      </div>
    </header>
  );
}
