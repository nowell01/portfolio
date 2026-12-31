/**
 * Content for every project page. Components stay presentational;
 * all copy, figures and links live here. `href` is the page's URL and
 * `slug` names its theme and its view-transition names.
 */

export const cexDex = {
  id: 'cex-dex',
  slug: 'cryptoscan',
  href: '/projects/cryptoscan/',
  index: '01',
  category: 'Full-stack',
  badge: 'Featured',
  theme: 'royal',
  title: 'CryptoScan',
  subtitle:
    'Real-time arbitrage monitoring across 10 crypto exchanges, plus an order-book liquidity watchdog with KPI alerts and weekly AI reports',
  summary:
    'A .NET 10 backend checks 24 trading pairs on 9 centralized exchanges and Hyperliquid every 15 seconds, serves them from an in-memory cache, and fires an alert when a price gap between liquid markets reaches 3%: live on a React dashboard over SignalR, and to Telegram subscribers. A second module, the Liquidity Watchdog, streams Gate and MEXC order books, scores watched tokens against KPI targets every second, and sends breach alerts and weekly reports with an AI summary. Everything is stored in PostgreSQL and ships to Azure Container Apps through GitHub Actions.',
  links: [
    { label: 'Live', text: 'cryptoscan.tech', url: 'https://cryptoscan.tech' },
    {
      label: 'Code',
      text: 'github.com/nowell01/CryptoScan',
      url: 'https://github.com/nowell01/CryptoScan',
    },
  ],
  role: 'Solo · design, backend, frontend, DevOps',
  cover: {
    src: 'images/dashboard.webp',
    width: 1700,
    height: 1062,
    alt: 'CryptoScan arbitrage dashboard: BTC, ETH, SOL and XRP cards rank all ten exchanges by price with 24h volume and spread, the AI Alert Summary bar sits above them, and an alerts sidebar lists TRX and STRK arbitrage alerts on the right.',
    caption:
      'Live dashboard (desktop), 24 pairs across ten exchanges. Each card ranks the ten exchanges by price and shows the spread; the sidebar lists arbitrage alerts as SignalR pushes them in.',
  },
  /* Shown on the scrolling tape at the top of the page: real pairs, exchanges and rules from the system */
  ticker: [
    'BTC/USDT',
    'ETH/USDT',
    'SOL/USDT',
    'HYPE/USDT',
    'PEPE/USDT',
    'TRX/USDT',
    'Spread ≥ 3% → alert',
    'Prices every 15 s',
    'Volume ≥ $50k to alert',
    '24 pairs',
    '10 exchanges',
    'Order books · 1 sample/s',
    'SignalR push',
    'Telegram notify',
  ],
  stats: [
    { value: '10', label: 'exchanges: 9 centralized, plus Hyperliquid' },
    { value: '24', label: 'trading pairs refreshed every 15 seconds' },
    { value: '20–50 ms', label: 'price API response from the in-memory cache, down from 2–9 s' },
    { value: '138', label: 'xUnit tests, from exchange parsing to the Watchdog, run in CI on every pull request' },
  ],
  problem: [
    'The same coin often trades at slightly different prices on different exchanges. Checking ten exchanges by hand is too slow to catch these gaps, and some of them close within minutes.',
    'I wanted one system that collects prices from every exchange, finds the gaps that matter, and alerts me right away, in the browser and on my phone. Then I pointed the same pipeline at token teams: the Liquidity Watchdog checks, minute by minute, whether a token’s order books stay tight and deep enough.',
  ],
  features: [
    {
      verb: 'Collects',
      text: 'prices from Binance, Coinbase, KuCoin, Bybit, OKX, Kraken, HTX, Gate, MEXC and Hyperliquid every 15 seconds, in parallel',
    },
    { verb: 'Caches', text: 'the latest scan in memory, so the dashboard API answers in about 20–50 ms instead of 2–9 s' },
    { verb: 'Compares', text: 'every exchange for each of 24 pairs and flags spreads of 3% or more, counting only markets with at least $50,000 of daily volume' },
    { verb: 'Pushes', text: 'alerts to the dashboard over WebSockets, so there is no page refresh' },
    { verb: 'Messages', text: 'every Telegram subscriber, with a 4-minute cooldown per coin' },
    { verb: 'Watches', text: 'live order books for a token watchlist and opens a breach when a token misses its KPI targets' },
    { verb: 'Summarizes', text: 'alert activity from the last hour up to 14 days with an LLM, on demand' },
  ],
  watchdog: {
    intro: [
      'The second module is built for token teams, whose listings depend on liquidity. It keeps live order books for a watchlist of tokens on Gate and MEXC and checks, every second, whether the market meets the targets a team would promise its exchange partners.',
      'It started with 10 prospect tokens, seeded from a JSON watchlist; each pair can carry its own targets.',
    ],
    image: {
      src: 'images/watchdog-home.webp',
      width: 1440,
      height: 1000,
      alt: 'CryptoScan Liquidity Watchdog homepage: the headline "Know whether your market maker is delivering" with buttons to request a pilot or view the live market dashboard, next to a purple watchdog looking over a simulated trading terminal with an order book, a spread chart, recent trades and spread, depth and uptime readings.',
      caption:
        'The redesigned cryptoscan.tech homepage pitches the Watchdog to token teams: a simulated order book shows the spread, depth and uptime targets it checks, and scrolling walks through how it works.',
    },
    targets: [
      { value: '150 bps', label: 'maximum spread for a $1,000 order' },
      { value: '$5,000', label: 'depth on each side within ±2% of the mid price' },
      { value: '90%', label: 'minimum uptime' },
    ],
    steps: [
      {
        verb: 'Stream:',
        text: 'WebSocket depth feeds from Gate (JSON) and MEXC (protobuf), each synced from a snapshot plus deltas, with a resync when a sequence gap appears',
      },
      {
        verb: 'Sample:',
        text: 'every watched book once a second, measuring spread at the target order size and depth inside the band; one row per pair per minute in PostgreSQL',
      },
      {
        verb: 'Score:',
        text: 'an hour is only ranked with at least 30 minutes of valid data, so gaps in my own feed never count against the token',
      },
      {
        verb: 'Breach:',
        text: 'opens after 10 failing minutes and closes after 3 healthy ones, with an alert to a private Telegram chat',
      },
      {
        verb: 'Report:',
        text: 'a weekly HTML report per token (time out of target, breaches, worst hours) goes to a private Telegram chat. Code writes the findings; the AI adds one sentence, and is rejected if it uses a number that is not in the data',
      },
    ],
  },
  aiSummary: {
    intro: [
      'After a few months the system had logged thousands of alerts, too many to read one by one. I added an AI report to the dashboard: pick a window from 1 hour to 14 days, and it explains what happened, which routes were busiest, and which alerts are probably not real opportunities. The weekly Watchdog reports use the same LLM client.',
    ],
    steps: [
      {
        verb: 'Digest first:',
        text: 'C# groups the alerts by coin and route, computes average and maximum spreads, and keeps the 10 largest. The model gets a small JSON digest, not thousands of rows.',
      },
      {
        verb: 'Risk flags in code:',
        text: 'routes are tagged before the model sees them: extreme spreads (likely bad data), perpetual vs spot prices, and gaps that never close.',
      },
      {
        verb: 'Grounded prompt:',
        text: 'the model may only use numbers from the digest, must explain flagged routes, and must reply in one fixed JSON shape: headline, activity level, highlights and warnings.',
      },
      {
        verb: 'Safe parsing:',
        text: 'the backend extracts and validates the JSON, and falls back to plain text instead of failing.',
      },
      {
        verb: 'Cost control:',
        text: 'each result is cached for 30 minutes, requests are limited to 3 per minute per IP, and calls retry with timeouts and a circuit breaker.',
      },
      {
        verb: 'Swappable provider:',
        text: 'an ILlmClient interface over any OpenAI-compatible API. It runs on Groq with gpt-oss-120b, set in configuration.',
      },
    ],
    image: {
      src: 'images/ai-summary.webp',
      width: 1440,
      height: 396,
      alt: 'AI Alert Summary panel marked "busy" for a 14-day window: the headline says STRK/USDT dominates recent arbitrage alerts with spreads near 5%, followed by a paragraph, five route highlights and two warnings about perp vs spot routes.',
      caption:
        'AI summary of 14 days of production data: 9 alerts reduced to a headline, five route highlights and two risk warnings, with the model and token count underneath.',
    },
  },
  architecture: {
    sources: [
      { name: 'Binance' },
      { name: 'Coinbase' },
      { name: 'KuCoin' },
      { name: 'Bybit' },
      { name: 'OKX' },
      { name: 'Kraken' },
      { name: 'HTX' },
      { name: 'Gate' },
      { name: 'MEXC' },
      { name: 'Hyperliquid', note: 'perps', dex: true },
    ],
    fetchNote: 'IHttpClientFactory · Task.WhenAll · one bulk ticker request for Kraken, HTX, Gate and MEXC',
    pipeline: [
      { name: 'PriceMonitorService', detail: 'BackgroundService · every 15 s' },
      { name: 'PriceCache', detail: 'in memory · /api/prices in 20–50 ms' },
      { name: 'ArbitrageDetector', detail: 'every 5 min · spread ≥ 3%, volume ≥ $50k → alert' },
      { name: 'AlertService', detail: 'log · broadcast · notify' },
    ],
    outputs: [
      { name: 'SignalR AlertHub', detail: '/hubs/alerts · WebSockets only' },
      { name: 'TelegramNotifier', detail: 'all /start subscribers' },
      { name: 'PostgreSQL', detail: 'EF Core 10 · prices · alerts · watchdog' },
      { name: 'REST API', detail: '/api/prices · /api/alerts · /api/insights' },
    ],
    clients: [
      { name: 'React + Vite dashboard', detail: 'Vercel · @microsoft/signalr' },
      { name: 'Telegram bot', detail: 'webhook · /start subscribers' },
    ],
    hosting:
      'Backend: Docker image → Azure Container Apps (one replica), deployed by GitHub Actions after tests and an image scan · Database: Azure Database for PostgreSQL Flexible Server · Frontend: Vercel with a strict CSP',
  },
  challenges: [
    {
      title: 'A slow price endpoint',
      text: 'Every dashboard request used to call every exchange and took 2–9 s. A background loop now refreshes an in-memory PriceCache every 15 s, so the endpoint answers in about 20–50 ms.',
      code: 'PriceCache',
    },
    {
      title: 'Order books that stay correct',
      text: 'Gate and MEXC send a snapshot, then deltas. One shared synchronizer drops updates the snapshot already contains, and resyncs as soon as a sequence gap shows the book is stale.',
    },
    {
      title: 'Thin and fake markets',
      text: 'On HTX, STRK trades about $9,000 a day at over 20% below the other nine exchanges, and it set off false alerts. The detector now recomputes each spread from exchanges with at least $50,000 of daily volume, so a dead market can neither trigger an alert nor hide a real one. Its price still shows on the dashboard.',
    },
    {
      title: 'Duplicate minutes on deploy',
      text: 'During a deploy the old and new replicas overlap, so a minute could be saved twice, and one bad row blocked every later one. The sampler now skips minutes that are already saved, and the app runs on one replica.',
    },
    {
      title: 'Database access from a singleton',
      text: 'The stores use IDbContextFactory to create a short-lived context per operation, so background workers and singletons can use the database safely.',
      code: 'IDbContextFactory',
    },
    {
      title: 'From JSON files to PostgreSQL',
      text: 'Replaced flat-file storage with PostgreSQL and EF Core migrations behind store interfaces, and wrote a one-time importer to move the existing history.',
    },
    {
      title: 'From App Service to containers',
      text: 'Containerized the API and moved it from Windows App Service to Azure Container Apps, with a GitHub Actions pipeline that tests, builds, scans, pushes and deploys on every push to main.',
    },
    {
      title: 'Cross-origin real-time connection',
      text: 'Set up the CORS policy with credentials so the Vercel frontend can open a SignalR WebSocket to the Azure backend.',
    },
    {
      title: 'Many Telegram subscribers',
      text: 'A webhook controller saves subscribers with INSERT … ON CONFLICT DO NOTHING, so anyone who sends /start is added exactly once and gets every alert. A cooldown per coin stops spam.',
      code: '/start',
    },
  ],
  alertsImage: {
    src: 'images/alerts.webp',
    width: 320,
    height: 1245,
    alt: 'Alert feed listing TRX, STRK and GRAM arbitrage alerts, each with the buy and sell exchange, both prices, the spread percentage and the date.',
    caption: 'Alert feed: buy/sell exchange, prices, spread %',
  },
  endpoints: [
    { method: 'GET', path: '/api/prices', description: 'Latest prices from every exchange, cached and refreshed every 15 s' },
    { method: 'GET', path: '/api/prices/{symbol}', description: 'Prices for one trading pair' },
    { method: 'GET', path: '/api/alerts/history', description: 'Logged alerts, newest first (200 by default)' },
    { method: 'GET', path: '/api/insights/summary?hours=24', description: 'AI summary of alerts in a 1 h – 14 day window' },
    { method: 'GET', path: '/api/watchdog/health', description: 'Order-book feed health and last-hour coverage per pair (admin key)' },
    { method: 'GET', path: '/api/watchdog/pairs/{id}/summary', description: 'KPI summary and breaches for a pair (admin key)' },
    { method: 'POST', path: '/api/watchdog/tokens/{id}/report', description: 'Send a weekly report to the private chat (admin key)' },
    { method: 'POST', path: '/api/telegram/webhook', description: 'Adds subscribers when they send /start (secret token)' },
    { method: 'WS', path: '/hubs/alerts', description: 'SignalR stream of new alerts' },
    { method: 'GET', path: '/health/ready', description: 'Readiness probe, checks PostgreSQL' },
  ],
  overviewTags: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'SignalR', 'WebSockets', 'React', 'Docker', 'Azure'],
  stack: [
    'C#',
    '.NET 10',
    'ASP.NET Core Web API',
    'SignalR',
    'BackgroundService',
    'IHttpClientFactory',
    'WebSocket depth feeds',
    'Protobuf',
    'Telegram.Bot',
    'LLM API (Groq, OpenAI-compatible)',
    'IMemoryCache',
    'Rate limiting',
    'Http.Resilience',
    'PostgreSQL',
    'Entity Framework Core 10',
    'Npgsql',
    'xUnit',
    'React 18',
    'Vite',
    'Motion',
    '@microsoft/signalr',
    'Docker',
    'Azure Container Apps',
    'Azure Container Registry',
    'Azure Database for PostgreSQL',
    'GitHub Actions',
    'Vercel',
    'REST APIs',
    'Git',
  ],
};

export const todoApp = {
  id: 'todo-app',
  slug: 'todo',
  href: '/projects/todo-app/',
  index: '02',
  category: 'Full-stack',
  badge: 'Personal',
  theme: 'gold',
  title: 'Todo App: FastAPI + React',
  subtitle: 'A full-stack task manager with user accounts, a typed REST API and a one-command Docker setup',
  summary:
    'A todo application with accounts, built to learn FastAPI end to end: a typed REST API with JWT login, PostgreSQL with Alembic migrations, a React + TypeScript frontend, and a Docker Compose setup that starts everything with one command.',
  links: [
    {
      label: 'Code',
      text: 'github.com/nowell01/todo-app',
      url: 'https://github.com/nowell01/todo-app',
    },
  ],
  role: 'Solo · backend, frontend, tests, DevOps',
  cover: {
    src: 'images/todo-app.webp',
    width: 979,
    height: 671,
    alt: 'Todo app showing an add form with a priority dropdown, All / Active / Done tabs, a title search box, and four todos with High, Normal and Low priority badges and Edit and Delete buttons.',
    caption:
      'The app after login: add a todo with a priority, filter by status, search titles, and edit or delete inline.',
  },
  stats: [
    { value: '8', label: 'REST endpoints for auth and todos, documented in Swagger' },
    { value: '16', label: 'pytest tests on an isolated in-memory database' },
    { value: '3', label: 'containers (PostgreSQL, API, nginx) started by Docker Compose' },
    { value: '2', label: 'CI jobs on every push: backend tests, frontend type-check and build' },
  ],
  brief: [
    'I wanted to learn Python web development by building a complete product, not by following a single tutorial: accounts, a real database, migrations, tests and a reproducible setup.',
    'A todo app keeps the domain simple, so all the attention goes to the engineering around it: authentication, data ownership, validation and tooling.',
  ],
  goal: 'Goal: anyone can clone the repo, run one command, and get the same working app and API docs.',
  features: [
    { verb: 'Accounts:', text: 'register and log in; passwords hashed with Argon2, sessions as JWT bearer tokens' },
    { verb: 'Per-user data:', text: 'every query is scoped to the logged-in user, so nobody sees another user’s todos' },
    { verb: 'Todos:', text: 'create, edit, complete and delete, with high, normal and low priority' },
    { verb: 'Filtering:', text: 'by status and title search, with pagination and a “Load more” button' },
    { verb: 'Validation:', text: 'bad input is rejected with clear 422 errors before it reaches the database' },
  ],
  technical: [
    {
      verb: 'SQLModel models',
      text: 'shared by the database table and the request and response schemas, so the API and the data stay in sync',
    },
    {
      verb: 'Dependency injection:',
      text: 'the database session and the current user are FastAPI dependencies, reused by every route',
    },
    {
      verb: 'Ownership check:',
      text: 'one helper loads a todo only if it belongs to the user, and returns 404 instead of revealing that it exists',
    },
    {
      verb: 'Alembic migrations',
      text: 'run automatically when the backend container starts; the priority field arrived as a second migration',
    },
    {
      verb: 'Typed API client:',
      text: 'one TypeScript module owns every request, attaches the token, and turns FastAPI errors into readable messages',
    },
    {
      verb: 'Frontend details:',
      text: 'search is debounced by 300 ms, outdated responses are ignored, and a 401 sends the user back to the login screen',
    },
  ],
  testing: [
    {
      verb: 'pytest + TestClient:',
      text: 'each test gets a fresh in-memory SQLite database through dependency overrides, so tests never touch real data or need Docker',
    },
    {
      verb: 'Auth tests',
      text: 'cover the real register → login → token flow, garbage tokens, and one user trying to read another user’s todo',
    },
    {
      verb: 'Docker Compose:',
      text: 'PostgreSQL 17 with a health check, the API, and a multi-stage build that serves the React app from nginx',
    },
    {
      verb: 'GitHub Actions',
      text: 'runs the backend tests on Python 3.14, and type-checks and builds the frontend on Node 22',
    },
  ],
  endpoints: [
    { method: 'POST', path: '/auth/register', description: 'Create an account' },
    { method: 'POST', path: '/auth/token', description: 'Log in and receive a JWT' },
    { method: 'GET', path: '/auth/me', description: 'The logged-in user' },
    { method: 'GET', path: '/todos', description: 'My todos: filter by status, search, paginate' },
    { method: 'POST', path: '/todos', description: 'Create a todo' },
    { method: 'GET', path: '/todos/{id}', description: 'One of my todos' },
    { method: 'PUT', path: '/todos/{id}', description: 'Replace a todo' },
    { method: 'DELETE', path: '/todos/{id}', description: 'Delete a todo' },
  ],
  outcome: [
    'I learned a second backend stack end to end, and saw how FastAPI’s ideas (dependency injection, typed models, middleware) map to the ASP.NET Core I use in CryptoScan.',
    'The project is built to be checked: clone it, run docker compose up, and the app, the database and the Swagger docs are all running.',
  ],
  overviewTags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
  stack: [
    'Python',
    'FastAPI',
    'SQLModel',
    'Pydantic',
    'PostgreSQL 17',
    'Alembic',
    'JWT (PyJWT)',
    'Argon2 (pwdlib)',
    'OAuth2 password flow',
    'pytest',
    'React 19',
    'TypeScript',
    'Vite',
    'Docker',
    'Docker Compose',
    'nginx',
    'GitHub Actions',
    'Git',
  ],
};

export const snowRemoval = {
  id: 'brilliant-snow',
  slug: 'snow',
  href: '/projects/snow-removal/',
  index: '03',
  category: 'Front-end',
  badge: 'Real client',
  theme: 'royal',
  title: 'Brilliant Snow Removal',
  subtitle: 'A multi-page website for a Toronto snow removal company',
  summary:
    'A React website for a snow clearing business in Toronto. It explains the services and seasonal plans, shows the coverage area on an interactive map, checks postal codes, and sends quote requests straight to the company inbox.',
  links: [
    { label: 'Live', text: 'brilliantsnow.ca', url: 'https://brilliantsnow.ca' },
    {
      label: 'Code',
      text: 'github.com/nowell01/brilliantsnowremoval',
      url: 'https://github.com/nowell01/brilliantsnowremoval',
    },
  ],
  role: 'Freelance · design, build, deployment',
  cover: {
    src: 'images/snow-home.webp',
    width: 1424,
    height: 890,
    alt: 'Brilliant Snow Removal homepage with the headline "Cleared, salted, and photographed. Every visit." next to a photo of a worker clearing a sidewalk with a snowblower.',
    caption: 'Homepage (desktop): one promise in the headline, and two calls to action: call now or request a quote.',
  },
  stats: [
    { value: '8', label: 'pages, with client-side routing' },
    { value: '8', label: 'service areas drawn on an interactive map' },
    { value: '4-step', label: 'quote form that emails the company directly' },
    { value: '1', label: 'custom domain successfully configured' },
  ],
  brief: [
    'The client clears driveways and sidewalks across Toronto and Markham. Most customers call, but some want to see prices and coverage first and send a request outside business hours.',
    'They needed a site that answers the common questions (what is included, how much it costs, do you cover my street) and turns a visit into a phone call or a quote request.',
  ],
  goal: 'Goal: every page ends in one action: call, or request a quote. A call bar stays pinned on phones.',
  features: [
    { verb: 'Services and plans:', text: 'five services with what is included, and three plans with price ranges' },
    { verb: 'Coverage map:', text: 'eight areas drawn as polygons on an OpenStreetMap map with Leaflet' },
    { verb: 'Postal code check:', text: 'tells a visitor right away whether their street is in the service area' },
    { verb: 'Quote form:', text: 'plan, services, property and contact in four steps, with a live summary' },
    { verb: 'Contact, FAQ and About', text: 'pages, plus Vercel Analytics to see where visitors come from' },
  ],
  gallery: [
    {
      src: 'images/snow-areas.webp',
      width: 1424,
      height: 890,
      alt: 'Service areas page: a postal code checker and list of areas on the left, and a map of Toronto with full-coverage areas in solid navy and select-street areas in dashed blue.',
      caption: 'Service areas: hovering an area in the list highlights it on the map, and the other way round',
    },
    {
      src: 'images/snow-mobile.webp',
      width: 375,
      height: 844,
      alt: 'Brilliant Snow Removal homepage on a phone, with a call button pinned to the bottom of the screen.',
      caption: 'Mobile, with the pinned call bar',
      portrait: true,
    },
  ],
  quoteImage: {
    src: 'images/snow-quote.webp',
    width: 1424,
    height: 890,
    alt: 'Request a quote page: a form with plan buttons, service chips, property and contact fields, and a side panel showing the phone number and the selected plan.',
    caption: 'Quote form: choices are buttons and chips instead of dropdowns, and the side panel updates with the selected plan',
  },
  technical: [
    { verb: 'React 19 + React Router 7', text: 'for eight pages, with scroll-to-top on every route change' },
    {
      verb: 'Leaflet map',
      text: 'with one shared state for the hovered area, so the list and the map highlight together',
    },
    {
      verb: 'Postal code logic:',
      text: 'Toronto codes start with M; Markham is matched against its own list of L-prefixed areas',
    },
    {
      verb: 'Serverless email:',
      text: 'forms post to Web3Forms with the key in an environment variable, and fall back to the phone number on error',
    },
    { verb: 'All content in one data file,', text: 'so prices, areas and FAQs change without touching components' },
  ],
  outcome: [
    'I delivered a production site for a client with routing, a map and working forms.',
    'The business runs it on its own domain with no server to maintain, and every form lands in the owner’s inbox.',
  ],
  overviewTags: ['React 19', 'React Router', 'Leaflet', 'Web3Forms', 'Vercel'],
  stack: [
    'React 19',
    'React Router 7',
    'Vite',
    'Leaflet',
    'react-leaflet',
    'OpenStreetMap',
    'Web3Forms',
    'Vercel Analytics',
    'Responsive design',
    'Vercel',
    'Git',
  ],
};

export const mvcMusic = {
  id: 'mvc-music',
  slug: 'music',
  href: '/projects/mvc-music/',
  index: '04',
  category: 'Full-stack',
  badge: 'College',
  theme: 'royal',
  title: 'MVC Music Collection',
  subtitle: 'A role-based ASP.NET Core MVC app for a music studio’s musicians, albums, songs and performances',
  summary:
    'A server-rendered ASP.NET Core MVC app on .NET 9 that tracks a studio’s catalogue: the musicians, the instruments they play, the albums and songs they record, and the fee paid for every performance. It runs behind ASP.NET Core Identity with five roles, stores everything in SQLite through Entity Framework Core, and handles photo uploads, documents and Excel import and export.',
  links: [
    {
      label: 'Code',
      text: 'github.com/nowell01/MVC_Music',
      url: 'https://github.com/nowell01/MVC_Music',
    },
  ],
  role: 'Solo · college project at Niagara College',
  stats: [
    { value: '5', label: 'roles, from read-only User to Admin, each with a demo account' },
    { value: '51', label: 'role rules on controller actions, checked by ASP.NET Core Identity' },
    { value: '10', label: 'linked tables in the music data model, plus the Identity tables' },
    { value: '2', label: 'Excel flows: bulk instrument import and a performance report export' },
  ],
  brief: [
    'A music studio needs to know who plays what: which musicians it works with, the instruments each one plays, the albums and songs it records, and what it paid for every performance.',
    'I built the whole app on my own as a college project, so the focus was on doing the server-side basics properly: validation, security, data integrity and the small tools staff use every day.',
  ],
  /* Two sides of the record: the catalogue staff work with, and the platform underneath */
  sides: [
    {
      name: 'Side A · Catalogue',
      tracks: [
        {
          title: 'Musicians',
          text: 'full CRUD with validation for phone, SIN and age (at least 7), and a primary instrument plus others through a multi-select',
          tag: 'CRUD',
        },
        {
          title: 'Profile photos',
          text: 'each upload is resized to a 500×600 WebP photo and a 75×90 thumbnail with SkiaSharp',
          tag: 'SkiaSharp',
        },
        { title: 'Documents', text: 'attach several files to a musician and download them later', tag: 'Uploads' },
        { title: 'Albums, songs and genres', text: 'a linked catalogue: genres group albums, albums hold songs', tag: 'EF Core' },
        { title: 'Instruments', text: 'CRUD plus bulk import from an Excel sheet', tag: 'EPPlus' },
        {
          title: 'Performances',
          text: 'which musician played which song, on which instrument, the fee paid and comments',
          tag: 'Fees',
        },
      ],
    },
    {
      name: 'Side B · Platform',
      tracks: [
        {
          title: 'Performance report',
          text: 'per-musician totals, average fee and count, exported to Excel with SUM and COUNTA formulas',
          tag: 'Excel',
        },
        {
          title: 'Search, sort and filter',
          text: 'find musicians by name, phone, primary or other instrument; every column sorts',
          tag: 'LINQ',
        },
        { title: 'Pagination', text: 'page size per screen, remembered in a cookie for 8 hours', tag: 'Cookies' },
        {
          title: 'Sign-in and roles',
          text: 'ASP.NET Core Identity with five roles and a Security screen to assign them',
          tag: 'Identity',
        },
        {
          title: 'Email',
          text: 'Identity emails sent through MailKit to a Mailtrap sandbox',
          tag: 'MailKit',
        },
        {
          title: 'Installable app',
          text: 'a web app manifest and a service worker with an offline fallback page',
          tag: 'PWA',
        },
      ],
    },
  ],
  roles: {
    names: ['User', 'Staff', 'Supervisor', 'Admin', 'Security'],
    rows: [
      { area: 'View musicians, albums, songs, instruments, genres', access: [1, 1, 1, 1, 1] },
      { area: 'Create and edit musicians, albums, songs, instruments', access: [0, 1, 1, 1, 0] },
      { area: 'View and upload musician documents', access: [0, 1, 1, 1, 0] },
      { area: 'Performance report and Excel download', access: [0, 1, 1, 1, 0] },
      { area: 'Manage performances and genres, delete songs', access: [0, 0, 1, 1, 0] },
      { area: 'Delete musicians, albums, instruments, documents', access: [0, 0, 0, 1, 0] },
      { area: 'Assign user roles', access: [0, 0, 0, 1, 1] },
    ],
    note: 'The seeded Admin account also holds the Security role, which is how it can assign roles.',
  },
  /* Relationships from the data model, drawn as patch cables between entities */
  model: [
    { from: 'Genre', to: 'Album', kind: 'one-to-many', label: 'categorizes' },
    { from: 'Genre', to: 'Song', kind: 'optional', label: 'categorizes' },
    { from: 'Album', to: 'Song', kind: 'one-to-many', label: 'contains' },
    { from: 'Instrument', to: 'Musician', kind: 'one-to-many', label: 'primary instrument' },
    { from: 'Musician', to: 'Play', kind: 'one-to-many', label: 'plays' },
    { from: 'Instrument', to: 'Play', kind: 'one-to-many', label: 'played by' },
    { from: 'Musician', to: 'Performance', kind: 'one-to-many', label: 'performs' },
    { from: 'Song', to: 'Performance', kind: 'one-to-many', label: 'performed in' },
    { from: 'Instrument', to: 'Performance', kind: 'one-to-many', label: 'used in' },
    { from: 'Musician', to: 'Photo', kind: 'zero-or-one', label: 'has photo + thumbnail' },
    { from: 'Musician', to: 'Document', kind: 'one-to-many', label: 'has' },
  ],
  challenges: [
    {
      title: 'An audit trail nobody has to remember',
      text: 'The context overrides SaveChanges and stamps CreatedBy, CreatedOn, UpdatedBy and UpdatedOn on every IAuditable entity, using the signed-in user from IHttpContextAccessor.',
      code: 'SaveChanges',
    },
    {
      title: 'Two people editing one record',
      text: 'Musicians, albums and songs carry a RowVersion timestamp. If someone else saved first, the edit is stopped and the user sees what changed instead of overwriting it.',
      code: 'RowVersion',
    },
    {
      title: 'Photos that do not slow the list down',
      text: 'Uploads are decoded with SkiaSharp and stored twice: a full 500×600 WebP for the details page and a 75×90 thumbnail for lists, so a page of musicians stays light.',
    },
    {
      title: 'Rules a form cannot express',
      text: 'Attributes check phone and SIN formats; the model implements IValidatableObject for rules across fields, like a date of birth that is not in the future and an age of at least 7.',
      code: 'IValidatableObject',
    },
    {
      title: 'Excel in and out',
      text: 'Instruments import from the first sheet of an uploaded workbook after its header is checked; the performance report exports with bold headings, totals and live SUM and COUNTA formulas.',
    },
    {
      title: 'Many-to-many from a form',
      text: 'A musician’s other instruments are a Play join table, edited through a two-list multi-select and saved by comparing the selected IDs with the current ones.',
      code: 'Play',
    },
  ],
  overviewTags: ['ASP.NET Core MVC', '.NET 9', 'EF Core', 'SQLite', 'Identity', 'Bootstrap 5'],
  stack: [
    'C#',
    '.NET 9',
    'ASP.NET Core MVC',
    'Razor views',
    'Entity Framework Core 9',
    'SQLite',
    'ASP.NET Core Identity',
    'Role-based authorization',
    'EPPlus',
    'SkiaSharp',
    'MailKit',
    'Bootstrap 5',
    'jQuery Validation',
    'Service worker (PWA)',
    'Azure App Service',
    'Git',
  ],
};

export const projects = [cexDex, todoApp, snowRemoval, mvcMusic];

/** The project after `project` in the list, wrapping around to the first. */
export const nextProject = (project) => projects[(projects.indexOf(project) + 1) % projects.length];
