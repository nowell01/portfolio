import { EndpointTable, ProjectFacts, Prose, SectionTitle, Shot, TagList } from '../../components/Content.jsx';
import NextProject from '../../components/NextProject.jsx';
import { CryptoArt } from '../../components/ProjectArt.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { cexDex as project } from '../../data/projects.js';
import { usePointerParallax, useTilt } from '../../hooks/usePointer.js';
import styles from './CryptoScanPage.module.css';

/* Short hex digest of a string (FNV-1a), used as a decorative "block hash" */
function hashOf(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `0x${(h >>> 0).toString(16).padStart(8, '0')}`;
}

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

function Ticker({ items }) {
  const track = (hidden) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={item} className={styles.tick}>
          <span className={styles.tickMark} data-up={i % 3 !== 1 || undefined}>
            {i % 3 !== 1 ? '▲' : '▼'}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );

  // Decorative: every fact on the tape is also stated in the page
  return (
    <div className={`marquee marquee-decor ${styles.ticker}`} aria-hidden="true">
      {track()}
      {track(true)}
    </div>
  );
}

function Hero() {
  const sceneRef = usePointerParallax();

  return (
    <section ref={sceneRef} className={styles.hero} aria-labelledby="project-title">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <p className="kicker">Project {project.index} · Full-stack · Real-time</p>
          <h1
            id="project-title"
            className={styles.title}
            data-text={project.title}
            style={{ viewTransitionName: 'vt-title-cryptoscan' }}
          >
            {project.title}
          </h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.summary}>{project.summary}</p>
          <ProjectFacts project={project} className={styles.facts} />
        </div>

        <div className={styles.chartWindow} style={{ viewTransitionName: 'vt-art-cryptoscan' }}>
          <div className={styles.windowBar} aria-hidden="true">
            <span className={styles.live}>Live</span>
            <span>spread monitor · 24 pairs · 10 exchanges</span>
          </div>
          <CryptoArt className={styles.chartArt} />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className={styles.statsSection} aria-label="Key figures">
      <dl className={`container ${styles.stats}`}>
        {project.stats.map(({ value, label }, i) => (
          <div key={label} className={`reveal ${styles.stat}`}>
            <span className={styles.statHead} aria-hidden="true">
              <span>BLK {String(i + 1).padStart(2, '0')}</span>
              <span>{hashOf(label)}</span>
            </span>
            <dt className={styles.statValue}>{value}</dt>
            <dd className={styles.statLabel}>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Terminal({ title, children, className = '' }) {
  return (
    <div className={`${styles.terminal} ${className}`}>
      <div className={styles.terminalBar}>
        <span className={styles.lights} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.terminalTitle}>{title}</span>
      </div>
      <div className={styles.terminalBody}>{children}</div>
    </div>
  );
}

function Cover() {
  const tiltRef = useTilt(5);
  return (
    <section className={styles.coverSection} aria-label="Dashboard screenshot">
      <div className="container">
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

/* Features as a chain of blocks: each one names the hash of the block before */
function Chain() {
  let previous = '0x00000000';
  const blocks = project.features.map((feature, i) => {
    const hash = hashOf(feature.verb + feature.text);
    const block = { ...feature, n: i + 1, hash, previous };
    previous = hash;
    return block;
  });

  return (
    <section className={styles.section} aria-labelledby="problem-title">
      <div className={`container ${styles.problemGrid}`}>
        <div className={styles.problemText}>
          <SectionTitle id="problem-title" kicker="The problem">
            Price gaps close <span className="sheen">fast</span>
          </SectionTitle>
          <Prose paragraphs={project.problem} />
        </div>

        <div>
          <h3 className={styles.chainTitle}>What it does</h3>
          <ol className={styles.chain}>
            {blocks.map(({ n, verb, text, hash, previous: prev }) => (
              <li key={verb} className={`reveal ${styles.block}`}>
                <span className={styles.blockHead} aria-hidden="true">
                  <span>Block #{String(n).padStart(2, '0')}</span>
                  <span>prev {prev}</span>
                  <span className={styles.blockHash}>{hash}</span>
                </span>
                <p>
                  <strong>{verb}</strong> {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Flow({ label }) {
  return (
    <div className={styles.flow} aria-hidden="true">
      <span className={styles.flowLine}>
        <i />
        <i />
      </span>
      {label && <span className={styles.flowLabel}>{label}</span>}
    </div>
  );
}

function Node({ name, detail, tone }) {
  return (
    <div className={styles.node} data-tone={tone}>
      <span className={styles.nodeName}>{name}</span>
      {detail && <span className={styles.nodeDetail}>{detail}</span>}
    </div>
  );
}

function Architecture() {
  const { sources, fetchNote, pipeline, outputs, clients, hosting } = project.architecture;

  return (
    <section className={styles.section} aria-labelledby="architecture-title">
      <div className="container">
        <SectionTitle id="architecture-title" kicker="Architecture">
          From ten exchanges to one alert
        </SectionTitle>

        <figure className={`reveal ${styles.diagram}`}>
          <figcaption className="visually-hidden">
            Prices from ten exchanges flow into PriceMonitorService every 30 seconds and are kept in PriceCache. Every
            5 minutes ArbitrageDetector checks them and AlertService feeds the SignalR hub, Telegram notifier,
            PostgreSQL storage and REST API. The React dashboard and Telegram bot consume them.
          </figcaption>

          <ul className={styles.sources}>
            {sources.map(({ name, note, dex }) => (
              <li key={name} className={styles.source} data-dex={dex || undefined}>
                {name}
                {note && <span className={styles.sourceNote}> ({note})</span>}
                <span className={styles.sourceType}>{dex ? 'DEX' : 'CEX'}</span>
              </li>
            ))}
          </ul>

          <Flow label={fetchNote} />

          <ol className={styles.pipeline}>
            {pipeline.map((step) => (
              <li key={step.name}>
                <Node {...step} tone="core" />
              </li>
            ))}
          </ol>

          <Flow />

          <ul className={styles.row}>
            {outputs.map((output) => (
              <li key={output.name}>
                <Node {...output} />
              </li>
            ))}
          </ul>

          <Flow />

          <ul className={`${styles.row} ${styles.clients}`}>
            {clients.map((client) => (
              <li key={client.name}>
                <Node {...client} tone="client" />
              </li>
            ))}
          </ul>

          <p className={styles.hosting}>{hosting}</p>
        </figure>
      </div>
    </section>
  );
}

/* Depth-bar widths for the decorative order book: deeper levels hold more size */
const ASKS = [92, 74, 81, 58, 46, 33];
const BIDS = [38, 52, 61, 70, 88, 97];

function OrderBook() {
  return (
    <div className={styles.book} aria-hidden="true">
      <div className={styles.bookHead}>
        <span>Order book · Gate / MEXC</span>
        <span className={styles.live}>1 sample/s</span>
      </div>
      <ol className={styles.levels}>
        {ASKS.map((w, i) => (
          <li key={`a${i}`} className={styles.ask} style={{ '--w': `${w}%`, '--i': i }}>
            <span>ask</span>
          </li>
        ))}
      </ol>
      <div className={styles.mid}>
        <span>spread ≤ 150 bps @ $1,000</span>
        <span className={styles.band}>±2% band</span>
      </div>
      <ol className={styles.levels}>
        {BIDS.map((w, i) => (
          <li key={`b${i}`} className={styles.bid} style={{ '--w': `${w}%`, '--i': i }}>
            <span>bid</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Watchdog() {
  const { intro, targets, steps, image } = project.watchdog;

  return (
    <section className={styles.section} aria-labelledby="watchdog-title">
      <div className="container">
        <div className={styles.watchGrid}>
          <div className={styles.watchText}>
            <SectionTitle id="watchdog-title" kicker="New · Liquidity Watchdog">
              Is the market <span className="sheen">deep enough?</span>
            </SectionTitle>
            <Prose paragraphs={intro} />
            <dl className={styles.targets}>
              {targets.map(({ value, label }) => (
                <div key={label} className={`reveal ${styles.target}`}>
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <OrderBook />
        </div>

        <ol className={styles.watchSteps}>
          {steps.map(({ verb, text }, i) => (
            <li key={verb} className={`reveal ${styles.watchStep}`}>
              <span className={styles.stepIndex} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p>
                <strong>{verb}</strong> {text}
              </p>
            </li>
          ))}
        </ol>

        <Shot image={image} className={`reveal ${styles.watchShot}`} frameClassName={styles.watchFrame} />
      </div>
    </section>
  );
}

function AiSummary() {
  const { intro, steps, image } = project.aiSummary;

  return (
    <section className={styles.section} aria-labelledby="ai-title">
      <div className="container">
        <SectionTitle id="ai-title" kicker="New · AI alert summary">
          Thousands of alerts, <span className="sheen">one report</span>
        </SectionTitle>

        <div className={styles.aiGrid}>
          <Prose paragraphs={intro} />

          <Terminal title="GET /api/insights/summary?hours=24" className="reveal">
            <ol className={styles.log}>
              {steps.map(({ verb, text }, i) => (
                <li key={verb}>
                  <span className={styles.logIndex} aria-hidden="true">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                  <span>
                    <strong>{verb}</strong> {text}
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.prompt} aria-hidden="true">
              <span>$</span> <span className={styles.cursor} />
            </p>
          </Terminal>
        </div>

        <Shot image={image} className={`reveal ${styles.aiShot}`} />
      </div>
    </section>
  );
}

function Challenges() {
  return (
    <section className={styles.section} aria-labelledby="challenges-title">
      <div className="container">
        <SectionTitle id="challenges-title" kicker="Engineering log">
          Problems I solved
        </SectionTitle>

        <div className={styles.challengesLayout}>
          <ul className={styles.challenges}>
            {project.challenges.map(({ title, text, code }, i) => (
              <li key={title} className={`reveal ${styles.challenge}`}>
                <span className={styles.challengeId} aria-hidden="true">
                  FIX-{String(i + 1).padStart(3, '0')}
                </span>
                <h3 className={styles.challengeTitle}>{title}</h3>
                <p>{withInlineCode(text, code)}</p>
              </li>
            ))}
          </ul>
          <Shot image={project.alertsImage} className={styles.alerts} />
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
            REST &amp; real-time API
          </SectionTitle>
          <EndpointTable endpoints={project.endpoints} caption="CryptoScan API endpoints" className={styles.table} />
        </div>
        <div className={styles.apiCol}>
          <SectionTitle id="stack-title" kicker="Dependencies">
            Tech stack
          </SectionTitle>
          <TagList items={project.stack} label="CryptoScan tech stack" className={styles.stack} />
        </div>
      </div>
    </section>
  );
}

export default function CryptoScanPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current="cryptoscan" />
      <main id="main" className={styles.page}>
        <Ticker items={project.ticker} />
        <Hero />
        <Stats />
        <Cover />
        <Chain />
        <Architecture />
        <Watchdog />
        <AiSummary />
        <Challenges />
        <Api />
        <NextProject project={project} />
      </main>
      <SiteFooter />
    </>
  );
}

