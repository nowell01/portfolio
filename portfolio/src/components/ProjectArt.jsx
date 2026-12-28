/*
  Decorative artwork for each project's theme, shared by its card on the
  home page and its page header, so the view transition morphs one into the
  other. Everything here is aria-hidden: it illustrates, it carries no facts.
*/
import styles from './ProjectArt.module.css';

/* Small seeded random generator, so the chart is the same on every render */
function seeded(seed) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCandles(count, seed) {
  const rand = seeded(seed);
  const candles = [];
  let price = 120;
  for (let i = 0; i < count; i += 1) {
    // Random walk pulled back toward the middle, so the chart fills its frame
    const drift = (rand() - 0.5) * 22 + (115 - price) * 0.12;
    const open = price;
    const close = Math.max(40, Math.min(200, open + drift));
    const high = Math.max(open, close) + rand() * 9;
    const low = Math.min(open, close) - rand() * 9;
    candles.push({ open, close, high, low });
    price = close;
  }
  return candles;
}

const CANDLES = makeCandles(30, 7);

export function CryptoArt({ className = '' }) {
  const width = 600;
  const height = 360;
  const step = width / CANDLES.length;
  const lo = Math.min(...CANDLES.map((c) => c.low));
  const hi = Math.max(...CANDLES.map((c) => c.high));
  const y = (value) => height * 0.08 + ((hi - value) / (hi - lo)) * height * 0.84;
  const line = CANDLES.map((c, i) => `${(i * step + step / 2).toFixed(1)},${y(c.close).toFixed(1)}`).join(' ');

  return (
    <div className={`${styles.art} ${styles.crypto} ${className}`} aria-hidden="true">
      <div className={styles.hexes} />
      <svg className={styles.chart} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {[0.2, 0.4, 0.6, 0.8].map((f) => (
          <line key={f} x1="0" x2={width} y1={height * f} y2={height * f} className={styles.grid} />
        ))}
        {CANDLES.map((c, i) => {
          const x = i * step + step / 2;
          const up = c.close >= c.open;
          const top = y(Math.max(c.open, c.close));
          const body = Math.max(2, Math.abs(y(c.open) - y(c.close)));
          return (
            <g key={x} className={up ? styles.up : styles.down} style={{ '--i': i }}>
              <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} />
              <rect x={x - step * 0.3} y={top} width={step * 0.6} height={body} rx="1.5" />
            </g>
          );
        })}
        <polyline points={line} className={styles.priceLine} pathLength="1" />
      </svg>
      <div className={styles.spread}>
        <span>Δ spread</span>
        <strong>&gt; 3.00%</strong>
      </div>
    </div>
  );
}

const TASKS = [
  { text: 'Register & log in', priority: 'High', done: true },
  { text: 'Scope todos per user', priority: 'Normal', done: true },
  { text: 'docker compose up', priority: 'Low', done: false },
];

export function TodoArt({ className = '' }) {
  return (
    <div className={`${styles.art} ${styles.todo} ${className}`} aria-hidden="true">
      <div className={styles.paper} />
      <ul className={styles.tasks}>
        {TASKS.map(({ text, priority, done }, i) => (
          <li key={text} className={styles.task} data-done={done} style={{ '--i': i }}>
            <svg className={styles.box} viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="6" />
              <path d="M7 12.5l3.2 3.2L17 8.8" pathLength="1" />
            </svg>
            <span className={styles.taskText}>{text}</span>
            <span className={styles.priority} data-priority={priority}>
              {priority}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Six-armed snowflake built from one arm, rotated */
function Flake({ size, x, y, depth }) {
  return (
    <svg
      className={styles.flake}
      viewBox="-12 -12 24 24"
      style={{ '--size': `${size}px`, '--x': `${x}%`, '--y': `${y}%`, '--depth': depth }}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0V-10M0 -6l-3 -3M0 -6l3 -3M0 -2.5l-2 -2M0 -2.5l2 -2" />
        </g>
      ))}
    </svg>
  );
}

export function SnowArt({ className = '' }) {
  return (
    <div className={`${styles.art} ${styles.snow} ${className}`} aria-hidden="true">
      <div className={styles.moon} />
      <div className={`${styles.fall} ${styles.fallFar}`} />
      <div className={`${styles.fall} ${styles.fallNear}`} />
      <Flake size={64} x={72} y={18} depth={3} />
      <Flake size={34} x={20} y={26} depth={2} />
      <Flake size={22} x={48} y={12} depth={1} />
      {/* Toronto skyline, CN Tower in the middle */}
      <svg className={styles.skyline} viewBox="0 0 600 160" preserveAspectRatio="none">
        <path d="M-10 200V118H30V96H54V118H72V80H100V118H116V104H138V70H158V118H172V92H198V118H210V60H240V118H272L276 74H268L266 64L276 60L278 24L280 4L282 24L284 60L294 64L292 74H284L288 118H306V88H332V118H346V74H374V118H392V98H414V118H434V84H458V118H480V108H510V118H550V96H580V118H610V200Z" />
      </svg>
      <svg className={styles.drift} viewBox="0 0 600 60" preserveAspectRatio="none">
        <path d="M0 60V34c60-18 120-22 190-8s140 16 220-4 140-14 190 0v38z" />
      </svg>
    </div>
  );
}

/* Equalizer bar heights (percent of the strip) */
const BARS = [38, 62, 84, 55, 72, 46, 90, 64, 40, 76, 58, 88, 50, 68, 34, 80];

export function MusicArt({ className = '' }) {
  return (
    <div className={`${styles.art} ${styles.music} ${className}`} aria-hidden="true">
      <div className={styles.staff} />
      <div className={styles.deck}>
        <div className={styles.record}>
          <div className={styles.grooves} />
          <div className={styles.label}>
            <span>MVC</span>
            <small>Music</small>
          </div>
          <div className={styles.sheen} />
        </div>
        <svg className={styles.tonearm} viewBox="0 0 120 200">
          <circle cx="100" cy="20" r="12" />
          <path d="M100 20 L92 120 L64 168" />
          <rect x="52" y="160" width="22" height="14" rx="3" transform="rotate(-30 63 167)" />
        </svg>
      </div>
      <div className={styles.eq}>
        {BARS.map((h, i) => (
          <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
        ))}
      </div>
    </div>
  );
}

export const artFor = { cryptoscan: CryptoArt, todo: TodoArt, snow: SnowArt, music: MusicArt };
