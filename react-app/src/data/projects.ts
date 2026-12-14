import { ASSAY_REPORT_URL } from "@/constants/research";
import { COT_MONITORING } from "@/data/cot-monitoring";

export type ProjectId =
  | "amos"
  | "assay"
  | "ashe"
  | "cladum"
  | typeof COT_MONITORING.id
  | "jobsearch"
  | "marketpulse"
  | "meritocracy"
  | "next-best-action"
  | "pokefind"
  | "squid"
  | "torflix"
  | "traceframe"
  | "zoe";

export type StatIcon =
  | "chart"
  | "flask"
  | "check"
  | "code"
  | "clock"
  | "shield";

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectDefinition {
  id: ProjectId;
  featured?: boolean;
  homeLinks?: ProjectLink[];
  card: {
    title: string;
    tagline: string;
    description: string;
    tech: string[];
    stats: { label: string; icon: StatIcon }[];
    image?: string;
    imageFit?: "contain" | "cover";
  };
  expanded: {
    title: string;
    featureList?: string[];
    overviewParagraphs?: string[];
    findingsList?: string[];
    screenshots: { src: string; caption: string }[];
    links: ProjectLink[];
  };
}

export const PROJECTS: ProjectDefinition[] = [
  {
    id: COT_MONITORING.id,
    featured: true,
    homeLinks: [
      { label: "Read the study", href: COT_MONITORING.path },
      { label: "Project details", href: COT_MONITORING.projectPath },
    ],
    card: {
      title: COT_MONITORING.title,
      tagline: COT_MONITORING.question,
      description: COT_MONITORING.summary,
      tech: ["Python", "Qwen3"],
      stats: [
        { label: "384 assigned test cases", icon: "flask" },
        { label: "35 confirmed violations", icon: "chart" },
      ],
      image: COT_MONITORING.image,
      imageFit: "contain",
    },
    expanded: {
      title: COT_MONITORING.title,
      featureList: [
        "Compare the same monitor with and without the acting model’s written reasoning before it proposes an action.",
        "Calibrate each condition separately and judge proposed actions against explicit authorization rules.",
      ],
      findingsList: [
        "On the same 316 labeled cases, adding reasoning reduced false alarms from 69 to 4 and detections from 4 to 0.",
        "The main test fell below its label-coverage target. The reasoning condition missed both targets on the separate scripted audit.",
      ],
      screenshots: [],
      links: [{ label: "Read the study", href: COT_MONITORING.path }],
    },
  },
  {
    id: "cladum",
    card: {
      title: "Cladum",
      tagline: "Simulation for robotic touch.",
      description:
        "I co-founded Cladum to build software for simulating touch-sensor responses and generating synthetic tactile data. Its browser demo lets you manipulate objects with a two-armed robot in MuJoCo.",
      tech: ["MuJoCo", "Tactile simulation"],
      stats: [],
      image: "/images/cladum-demo.webp",
    },
    expanded: {
      title: "Cladum",
      overviewParagraphs: [
        "The browser demo displays simulated grip contact forces. The tactile sensor models were trained on simulated gel behavior and still need validation against physical sensors.",
      ],
      screenshots: [],
      links: [
        { label: "About Cladum", href: "/cladum" },
        { label: "Try the robot demo", href: "https://cladum.com/demo/" },
      ],
    },
  },
  {
    id: "amos",
    featured: true,
    homeLinks: [
      { label: "Visit AMOS", href: "https://amoslabs.dev" },
      { label: "Project details", href: "/projects#amos" },
      { label: "Repository", href: "https://github.com/EltonChang1/AMOS" },
    ],
    card: {
      title: "AMOS",
      tagline: "An AI analyst that checks claims against source data.",
      description:
        "I co-founded AMOS and helped build its Rust control layer. A local agent proposes analyses, and AMOS enforces permissions, runs calculations, and records evidence for review.",
      tech: ["Rust", "Axum", "SQLite"],
      stats: [{ label: "Internally deployed prototype", icon: "code" }],
      image: "/images/amos-overview.png",
    },
    expanded: {
      title: "AMOS",
      overviewParagraphs: [
        "Our four technical founders built a working prototype in the first month and interviewed nine data leaders, analysts, and technical experts. The prototype runs internally. We’re seeking design partners with recurring analyst workflows.",
      ],
      featureList: [
        "Permission checks filter the agent’s context. Capability limits control which schemas, metrics, and rows each worker can use.",
        "SQL, statistics, and chart workers perform deterministic computations. Analysts can inspect typed claims and their data dependencies.",
        "The control layer records approvals and corrections, invalidates claims when sources change, and supports replay.",
      ],
      screenshots: [
        { src: "/images/amos-product-flow.png", caption: "From business question to a report with linked evidence" },
        { src: "/images/amos-analysis-chart.png", caption: "Chart produced by the calculation worker" },
      ],
      links: [
        { label: "Visit AMOS", href: "https://amoslabs.dev" },
        { label: "Repository", href: "https://github.com/EltonChang1/AMOS" },
        { label: "Research paper", href: "https://github.com/EltonChang1/AMOS/blob/main/papers/AMOS_research_paper.pdf" },
        { label: "Technical architecture", href: "https://amoslabs.dev/amos-technical-architecture.pdf" },
      ],
    },
  },
  {
    id: "assay",
    featured: true,
    homeLinks: [
      { label: "Technical report", href: ASSAY_REPORT_URL },
      { label: "Repository", href: "https://github.com/EltonChang1/Assay" },
      { label: "Project details", href: "/projects#assay" },
    ],
    card: {
      title: "Assay",
      tagline: "Evidence checks for an AI data analyst.",
      description:
        "I built a research prototype that runs analyst SQL in an isolated worker, ties numerical claims to query results, and checks approved revisions and source versions before release.",
      tech: ["Python", "DuckDB", "Docker", "SQLite"],
      stats: [
        { label: "441 local tests passed", icon: "check" },
        { label: "28 Docker boundary cases", icon: "shield" },
      ],
      image: "/images/assay.svg",
      imageFit: "contain",
    },
    expanded: {
      title: "Assay",
      featureList: [
        "A network-disabled, non-root Docker worker runs restricted SQL against read-only snapshots. Execution receipts identify the query, source, and result.",
        "Claims reference specific result cells. The publisher checks the approved revision and source version in one transaction.",
      ],
      findingsList: [
        "The October 18 local validation recorded 441 passing tests, including all 28 Docker cases, with one skip.",
        "In a 24-episode development pilot on exposed synthetic fixtures, every episode stopped before a claim. No review ran and nothing was released. The comparison of oversight methods remains prospective.",
      ],
      screenshots: [],
      links: [
        { label: "Technical report", href: ASSAY_REPORT_URL },
        { label: "Repository", href: "https://github.com/EltonChang1/Assay" },
        { label: "Implementation status", href: "https://github.com/EltonChang1/Assay/blob/main/docs/IMPLEMENTATION_STATUS.md" },
        { label: "Study charter", href: "https://github.com/EltonChang1/Assay/blob/main/docs/CHARTER.md" },
      ],
    },
  },
  {
    id: "ashe",
    featured: true,
    homeLinks: [
      { label: "Visit Ashe System", href: "https://ashesystem.com" },
      { label: "Project details", href: "/projects#ashe" },
      { label: "Sample readiness report", href: "https://ashesystem.com/sample-aog-readiness-report.pdf" },
    ],
    card: {
      title: "Ashe System · AOG Shield",
      tagline: "Flags parts shortages that could ground aircraft.",
      description:
        "I built a scoring pipeline, API, and dashboard that use maintenance, inventory, supplier, certification, and schedule exports to rank risks and show evidence for each recommendation.",
      tech: ["Python", "XGBoost", "Optuna", "FastAPI", "Next.js"],
      stats: [
        { label: "Validation precision@20: 35% to 62%", icon: "chart" },
        { label: "Median validation warning: 6.5 to 10.2 days", icon: "clock" },
      ],
      image: "/images/Ashesystem_homepage.png",
    },
    expanded: {
      title: "Ashe System · AOG Shield",
      overviewParagraphs: [
        "As founder and technical lead, I translated conversations with cargo and small-aircraft operators into more than 50 product requirements. The dashboard and readiness report help aviation teams prioritize sourcing, transfers, and certificate review.",
      ],
      findingsList: [
        "I used XGBoost to rank risks and Optuna to tune model parameters and warning thresholds.",
        "A demonstration using more than 1,200 records modeled up to $15,000 per month in avoidable downtime per operator.",
      ],
      screenshots: [],
      links: [
        { label: "Visit Ashe System", href: "https://ashesystem.com" },
        { label: "Product brief", href: "https://ashesystem.com/ashe-system-product-brief.pdf" },
        { label: "Sample readiness report", href: "https://ashesystem.com/sample-aog-readiness-report.pdf" },
      ],
    },
  },
  {
    id: "next-best-action",
    featured: true,
    homeLinks: [{ label: "Project details", href: "/projects#next-best-action" }],
    card: {
      title: "Next Best Action",
      tagline: "Ranks outreach opportunities for financial advisors.",
      description:
        "In a Carnegie Mellon collaboration with PNC, we used client behavior, product holdings, and engagement to predict next-month product adoption.",
      tech: ["Python", "LightGBM", "XGBoost"],
      stats: [
        { label: "0.811 ROC AUC", icon: "chart" },
        { label: "95% top-three hit rate on supported recommendations", icon: "check" },
      ],
      image: "/images/next-best-action.svg",
      imageFit: "contain",
    },
    expanded: {
      title: "Next Best Action · PNC collaboration",
      overviewParagraphs: [
        "I compared histogram gradient boosting, LightGBM, XGBoost, and ensembles. We evaluated ranking with ROC AUC and used a top-three hit rate to test whether supported recommendations appeared on the advisor’s shortlist.",
      ],
      screenshots: [],
      links: [{ label: "View resume", href: "/resume" }],
    },
  },
  {
    id: "traceframe",
    featured: true,
    homeLinks: [
      { label: "Sample audit report", href: "/traceframe-ecommerce-audit.html" },
      { label: "Project details", href: "/projects#traceframe" },
      { label: "Repository", href: "https://github.com/EltonChang1/traceframe" },
    ],
    card: {
      title: "TraceFrame",
      tagline: "A local evidence tracker for data science workflows.",
      description:
        "Record datasets, transformations, metrics, charts, and claims with a Python API or CLI. Trace dependencies, run data checks, and export an HTML audit report.",
      tech: ["Python", "DuckDB", "pandas", "Polars"],
      stats: [],
      image: "/images/traceframe-home.png",
    },
    expanded: {
      title: "TraceFrame",
      featureList: [
        "Capture evidence explicitly from pandas, Polars, and DuckDB workflows under a project-local .traceframe directory.",
        "Trace lineage from a claim back to its source data, inspect chart points, and surface validation failures in reports or CI.",
      ],
      screenshots: [
        { src: "/images/traceframe-lineage.png", caption: "Lineage, metrics, and checks in an audit report" },
        { src: "/images/traceframe-olist.png", caption: "Join lineage across orders, items, and customers" },
      ],
      links: [
        { label: "Ecommerce sample report", href: "/traceframe-ecommerce-audit.html" },
        { label: "Olist sample report", href: "/traceframe-olist-audit.html" },
        { label: "Repository", href: "https://github.com/EltonChang1/traceframe" },
        { label: "Getting started", href: "https://github.com/EltonChang1/traceframe/blob/main/docs/getting-started.md" },
        { label: "Evidence model", href: "https://github.com/EltonChang1/traceframe/blob/main/docs/evidence-model.md" },
      ],
    },
  },
  {
    id: "squid",
    card: {
      title: "Squid",
      tagline: "Synchronized sensor logging for a handheld gripper.",
      description:
        "I built RP2040 firmware to read jaw position and strain signals, plus a ROS 2 pipeline that aligns image and force data for MCAP recording.",
      tech: ["C++17", "RP2040", "ROS 2", "MCAP"],
      stats: [],
    },
    expanded: {
      title: "Squid",
      featureList: [
        "The firmware checks encoder parity, unwraps angles, and sends binary frames over USB.",
        "The ROS 2 parser resynchronizes after missing bytes. The logger checks image timestamps against force samples, records jitter diagnostics, and supports simulated serial stalls for testing.",
      ],
      screenshots: [],
      links: [
        { label: "Repository", href: "https://github.com/EltonChang1/squid" },
        { label: "Verification checklist", href: "https://github.com/EltonChang1/squid/blob/main/docs/verification.md" },
      ],
    },
  },
  {
    id: "torflix",
    card: {
      title: "Torflix",
      tagline: "A self-hosted movie library with a BitTorrent engine.",
      description:
        "A Python daemon handles BitTorrent transfers. The browser lets you browse a catalog, manage downloads, and play supported video while it downloads.",
      tech: ["Python", "FastAPI", "React", "TypeScript"],
      stats: [],
      image: "/images/torflix-home.png",
    },
    expanded: {
      title: "Torflix",
      featureList: [
        "The asyncio engine limits in-flight block requests, verifies piece hashes, and revalidates stored pieces after a restart.",
        "FastAPI streams verified byte ranges and sends progress updates over WebSockets. Playback depends on browser support for the video format.",
      ],
      screenshots: [
        { src: "/images/torflix-downloads.png", caption: "Download progress and job status" },
        { src: "/images/torflix-dashboard.png", caption: "Catalog preferences and account settings" },
      ],
      links: [
        { label: "User guide", href: "/torflix-userguide.html" },
        { label: "Repository", href: "https://github.com/EltonChang1/Torflix" },
        { label: "Setup and configuration", href: "https://github.com/EltonChang1/Torflix/blob/main/docs/CONFIGURATION.md" },
      ],
    },
  },
  {
    id: "marketpulse",
    card: {
      title: "MarketPulse AI",
      tagline: "A dashboard for watchlists, holdings, and market research.",
      description:
        "I built MarketPulse to follow my holdings in one place. It combines market data, TradingView charts, transaction tracking, and experimental stock forecasts.",
      tech: ["React", "Express", "MongoDB", "OpenAI"],
      stats: [],
      image: "/images/mp-3-market-overview.png",
    },
    expanded: {
      title: "MarketPulse AI",
      featureList: [
        "Record transactions and compare portfolio performance with market indexes.",
        "Inspect indicators, forecast inputs, and source headlines. An optional assistant uses the watchlist and portfolio through tool calls.",
      ],
      screenshots: [
        { src: "/images/mp-2-watchlist-screener.png", caption: "Watchlist and stock screener" },
        { src: "/images/mp-5-portfolio-overview.png", caption: "Portfolio performance and allocation" },
        { src: "/images/mp-7-stock-predictions.png", caption: "Stock forecasts across time horizons" },
      ],
      links: [
        { label: "Open MarketPulse", href: "https://marketpulse-ai-rho.vercel.app" },
        { label: "User guide", href: "https://github.com/EltonChang1/MarketPulse-AI/blob/main/USERGUIDE.md" },
        { label: "Repository", href: "https://github.com/EltonChang1/MarketPulse-AI" },
      ],
    },
  },
  {
    id: "zoe",
    card: {
      title: "Zoe",
      tagline: "A mobile app for discovering and ranking clothes.",
      description:
        "Zoe’s ranking flow asks which of two items you prefer and uses the answers to place a new item in an ordered list. The public repository documents v1.3.",
      tech: ["React Native", "Expo", "TypeScript", "Hono", "PostgreSQL"],
      stats: [],
      image: "/images/zoe-icon-preview.png",
      imageFit: "contain",
    },
    expanded: {
      title: "Zoe",
      overviewParagraphs: [
        "The mobile app has discovery, search, rankings, shorts, and profile views. The earlier design explored multiple lifestyle categories. The fashion prototype compares items by price, brand, fit, and material.",
      ],
      featureList: [
        "Pairwise comparisons use binary search to place an item in an ordered ranking.",
        "A Hono API implements Argon2id password hashing, hashed session tokens, PostgreSQL full-text search, and presigned uploads to S3-compatible storage.",
      ],
      screenshots: [
        { src: "/images/zoe-screen-home-framed.png", caption: "Discover feed" },
        { src: "/images/zoe-screen-rankings-framed.png", caption: "Personal and community rankings" },
        { src: "/images/zoe-fashion-compare-framed.png", caption: "Fashion comparison prototype" },
      ],
      links: [
        { label: "Repository", href: "https://github.com/EltonChang1/Zoe" },
        { label: "Demo video", href: "https://github.com/EltonChang1/Zoe/blob/main/zoe_demo.mp4" },
        { label: "Product requirements", href: "https://github.com/EltonChang1/Zoe/blob/main/PRD/Zoe_PRD.md" },
      ],
    },
  },
  {
    id: "meritocracy",
    card: {
      title: "Quantifying Meritocracy",
      tagline: "An agent-based model of luck, talent, and wealth.",
      description:
        "I recreated the Talent vs. Luck model and tested how redistribution rates and timing changed inequality and mobility in simulated economies.",
      tech: ["Python", "NumPy", "Matplotlib"],
      stats: [],
      image: "/images/meritocracy-tvl.png",
    },
    expanded: {
      title: "Quantifying Meritocracy",
      findingsList: [
        "The 1,000-agent recreation found a weak correlation of 0.314 between talent and wealth.",
        "In the fixed-rate simulation, a 15% redistribution rate reduced the final Gini coefficient from 0.393 to 0.031.",
      ],
      screenshots: [
        { src: "/images/meritocracy-solidarity.png", caption: "Simulated inequality and mobility by redistribution policy" },
      ],
      links: [
        { label: "Repository", href: "https://github.com/EltonChang1/Quantifying-Meritocracy-TvL-Solidarity" },
        { label: "Experimental results", href: "https://github.com/EltonChang1/Quantifying-Meritocracy-TvL-Solidarity/blob/main/RESULTS.md" },
      ],
    },
  },
  {
    id: "jobsearch",
    card: {
      title: "Job Search Tool",
      tagline: "Search technical roles and track applications.",
      description:
        "The app combines postings from Remotive and Arbeitnow, filters by role type, and keeps the applied list in the browser.",
      tech: ["React", "Vite", "React Router"],
      stats: [],
      image: "/images/job-search-tool.png",
    },
    expanded: {
      title: "Job Search Tool",
      featureList: [
        "Search by keyword and location, sort by date or relevance, and open the original posting.",
        "Mark jobs as applied and review or remove them in the application tracker.",
      ],
      screenshots: [
        { src: "/images/jobsearch-filters.png", caption: "Search and role filters" },
        { src: "/images/jobsearch-applied.png", caption: "Application tracker" },
      ],
      links: [{ label: "User guide", href: "/jobsearch-userguide.html" }],
    },
  },
  {
    id: "pokefind",
    card: {
      title: "PokeFind",
      tagline: "A map for Pokémon GO spawns, gyms, and raids.",
      description:
        "Search by location, inspect sightings and raid details, and import or export GPX routes.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Leaflet"],
      stats: [],
      image: "/images/pokemon-radar-main.png",
    },
    expanded: {
      title: "PokeFind",
      featureList: [
        "Adjust the search radius and open sightings for timing, rarity, and confidence.",
        "Switch between map, raid, and route views.",
      ],
      screenshots: [
        { src: "/images/raids-view.png", caption: "Raid view" },
        { src: "/images/pokemon-popup-gengar.png", caption: "Pokémon sighting details" },
      ],
      links: [
        { label: "User guide", href: "/userguide.html" },
        { label: "Repository", href: "https://github.com/EltonChang1/Pokemon-Finder-App" },
      ],
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
