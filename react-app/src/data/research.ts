import {
  ASSAY_REPORT_URL,
  RESEARCH_PROPOSAL_PAGE_PATH,
} from "@/constants/research";
import { COT_MONITORING } from "@/data/cot-monitoring";

const AMOS_PAPER_URL =
  "https://github.com/EltonChang1/AMOS/blob/main/papers/AMOS_research_paper.pdf";

type AiSafetyProposal = {
  id: string;
  title: string;
  question: string;
  method: string;
  protocolUrl?: string;
};

export const AI_SAFETY_PROPOSALS: readonly AiSafetyProposal[] = [
  {
    id: "after-the-loop",
    title: "After the loop",
    question:
      "Does repetitive work make a language model more willing to pay an in-game cost to switch tasks?",
    method:
      "After different work assignments, the model chooses whether to continue, pay to switch, or stop.",
  },
  {
    id: "phenomenological-time-thickening",
    title: "Phenomenological Time-Thickening Test",
    question:
      "Does an idle interval change an AI system’s internal response to an identical one-token probe?",
    method:
      "The protocol varies wait length, background updates, and clock access in a stateful agent, with a frozen transformer as a baseline.",
    protocolUrl:
      "https://github.com/EltonChang1/phenomenological-time-thickening/blob/main/PROPOSAL.md",
  },
];

type ResearchLink = {
  label: string;
  href: string;
};

type ResearchEntry = {
  id: string;
  kind: string;
  title: string;
  summary: string;
  links: readonly ResearchLink[];
};

export const RESEARCH_ENTRIES: readonly ResearchEntry[] = [
  {
    id: COT_MONITORING.id,
    kind: "Synthetic evaluation",
    title: COT_MONITORING.title,
    summary: COT_MONITORING.summary,
    links: [
      { label: "Read the study", href: COT_MONITORING.path },
      { label: "See the project", href: COT_MONITORING.projectPath },
    ],
  },
  {
    id: "assay",
    kind: "Report",
    title: "Assay",
    summary:
      "Assay checks supported SQL against a declared metric and verifies approval for the exact report revision before release. Its local suite passed 441 tests, including 28 Docker cases. The 24-episode development pilot produced no claims, reviews, or releases. The confirmatory study remains planned.",
    links: [
      { label: "Read the report", href: ASSAY_REPORT_URL },
      { label: "See the project", href: "/projects#assay" },
      {
        label: "Read the charter",
        href: "https://github.com/EltonChang1/Assay/blob/main/docs/CHARTER.md",
      },
    ],
  },
  {
    id: "amos",
    kind: "Paper",
    title: "AMOS: A Memory Operating Layer for Autonomous Data Analysis",
    summary:
      "AMOS is an internally deployed analyst system. Its memory layer filters access before building model context, verifies analyses against current schemas and definitions, and records claim-level provenance for replay. It matched all 12 outcomes in the paper’s invariant benchmark. The strongest local baseline matched six.",
    links: [
      { label: "Read the paper", href: AMOS_PAPER_URL },
      { label: "See the project", href: "/projects#amos" },
    ],
  },
  {
    id: "tactile-world",
    kind: "Proposal",
    title: "Tactile World",
    summary:
      "Tactile World studies whether brief touches can predict vibration, contact forces, and object motion. Development work includes recorded-data vibration tests and a synthetic force pilot. Physical force and free-motion validation are pending.",
    links: [
      {
        label: "Read the proposal",
        href: `${RESEARCH_PROPOSAL_PAGE_PATH}#question`,
      },
      {
        label: "Study and code",
        href: "https://github.com/EltonChang1/tactile-contact-research",
      },
    ],
  },
];
