export type ContributionStatus = "merged" | "open" | "draft" | "closed";

export const CONTRIBUTION_STATUS_LABELS: Record<ContributionStatus, string> = {
  merged: "Merged",
  open: "Open",
  draft: "Draft",
  closed: "Closed",
};

export type OpenSourceContribution = {
  repository: string;
  pullRequest: number;
  title: string;
  summary?: string;
  status: ContributionStatus;
  date: string;
};

type ContributorRepository = {
  project: string;
  repository: string;
  description: string;
  role: "Contributor" | "Pull request contributor";
  stars: number;
};

// Contributor indicates merged work or GitHub contributor association.
export const REPOSITORY_STARS_CHECKED_AT = "2026-12-13";

export const CONTRIBUTOR_REPOSITORIES: ContributorRepository[] = [
  {
    project: "Career Ops",
    repository: "career-ops-hq/career-ops",
    description: "AI tools for local job search and application tracking.",
    role: "Contributor",
    stars: 88323,
  },
  {
    project: "Apache Airflow",
    repository: "apache/airflow",
    description: "Orchestrates scheduled workflows.",
    role: "Contributor",
    stars: 47923,
  },
  {
    project: "SGLang",
    repository: "sgl-project/sglang",
    description: "Serves language and multimodal models.",
    role: "Pull request contributor",
    stars: 39813,
  },
  {
    project: "MLflow",
    repository: "mlflow/mlflow",
    description: "Tracks, evaluates, and monitors ML models and AI agents.",
    role: "Pull request contributor",
    stars: 29219,
  },
  {
    project: "ONNX Runtime",
    repository: "microsoft/onnxruntime",
    description: "Runs and accelerates machine learning models across platforms.",
    role: "Pull request contributor",
    stars: 165,
  },
  {
    project: "Statsmodels",
    repository: "statsmodels/statsmodels",
    description: "Statistical modeling and econometrics in Python.",
    role: "Contributor",
    stars: 11806,
  },
  {
    project: "SQLFluff",
    repository: "sqlfluff/sqlfluff",
    description: "Lints and formats SQL across dialects.",
    role: "Contributor",
    stars: 10060,
  },
  {
    project: "Apache DataFusion",
    repository: "apache/datafusion",
    description: "SQL query engine built in Rust.",
    role: "Contributor",
    stars: 9874,
  },
  {
    project: "Dynamo",
    repository: "ai-dynamo/dynamo",
    description: "Distributed inference serving for AI models.",
    role: "Pull request contributor",
    stars: 8697,
  },
  {
    project: "Featuretools",
    repository: "alteryx/featuretools",
    description: "Automated feature engineering in Python. The repository is archived.",
    role: "Pull request contributor",
    stars: 7702,
  },
  {
    project: "Panel",
    repository: "holoviz/panel",
    description: "Python framework for interactive dashboards and data apps.",
    role: "Contributor",
    stars: 5842,
  },
  {
    project: "Plotnine",
    repository: "has2k1/plotnine",
    description: "Grammar of graphics for Python.",
    role: "Contributor",
    stars: 4788,
  },
  {
    project: "vLLM Production Stack",
    repository: "vllm-project/production-stack",
    description: "Deploys vLLM inference on Kubernetes.",
    role: "Pull request contributor",
    stars: 2760,
  },
  {
    project: "Py-Shiny",
    repository: "posit-dev/py-shiny",
    description: "Reactive web apps in Python.",
    role: "Contributor",
    stars: 1773,
  },
  {
    project: "Aeon",
    repository: "aeon-toolkit/aeon",
    description: "Time-series machine learning in Python.",
    role: "Contributor",
    stars: 1493,
  },
  {
    project: "vLLM TPU Inference",
    repository: "vllm-project/tpu-inference",
    description: "Runs vLLM models on TPUs.",
    role: "Contributor",
    stars: 490,
  },
  {
    project: "VegaFusion",
    repository: "vega/vegafusion",
    description: "Server-side computation for Vega and Altair visualizations.",
    role: "Pull request contributor",
    stars: 425,
  },
  {
    project: "Stingray",
    repository: "StingraySoftware/stingray",
    description: "Spectral timing analysis in Python.",
    role: "Pull request contributor",
    stars: 230,
  },
  {
    project: "nbsite",
    repository: "holoviz-dev/nbsite",
    description: "Builds Sphinx sites from notebooks.",
    role: "Pull request contributor",
    stars: 31,
  },
  {
    project: "CycloneDX Python",
    repository: "CycloneDX/cyclonedx-python",
    description: "Generates software bills of materials for Python.",
    role: "Contributor",
    stars: 412,
  },
  {
    project: "Sigstore Python",
    repository: "sigstore/sigstore-python",
    description: "Signs and verifies Python packages.",
    role: "Pull request contributor",
    stars: 344,
  },
];

export const ALL_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    repository: "vllm-project/tpu-inference",
    pullRequest: 3604,
    title: "Guard weight-only quantization scheme selection",
    status: "draft",
    date: "2026-09-20",
  },
  {
    repository: "microsoft/onnxruntime",
    pullRequest: 32448,
    title: "Preserve virtual-only CUDA targets",
    status: "draft",
    date: "2026-09-04",
  },
  {
    repository: "ai-dynamo/dynamo",
    pullRequest: 14311,
    title: "Use VRAM-aware sizing for GPU test workers",
    status: "closed",
    date: "2026-11-23",
  },
  {
    repository: "ai-dynamo/dynamo",
    pullRequest: 14295,
    title: "Pass framework names to shared tests",
    status: "closed",
    date: "2026-09-20",
  },
  {
    repository: "sgl-project/sglang",
    pullRequest: 37074,
    title: "Clarify Mamba speculative slot accounting",
    status: "closed",
    date: "2026-10-04",
  },
  {
    repository: "sgl-project/sglang",
    pullRequest: 36801,
    title: "Fix MMLU thresholds in NPU DeepEP tests",
    status: "closed",
    date: "2026-10-04",
  },
  {
    repository: "sgl-project/sglang",
    pullRequest: 36771,
    title: "Keep temporary build artifacts out of Docker images",
    status: "closed",
    date: "2026-10-04",
  },
  {
    repository: "vllm-project/tpu-inference",
    pullRequest: 3474,
    title: "Respect language-only multimodal settings",
    status: "open",
    date: "2026-08-27",
  },
  {
    repository: "vllm-project/tpu-inference",
    pullRequest: 3471,
    title: "Initialize KV-cache connector state",
    status: "open",
    date: "2026-08-26",
  },
  {
    repository: "vllm-project/tpu-inference",
    pullRequest: 3475,
    title: "Make structured-decoding precompile optional",
    status: "draft",
    date: "2026-08-27",
  },
  {
    repository: "vllm-project/production-stack",
    pullRequest: 1058,
    title: "Use a TCP liveness probe for LMCache",
    status: "draft",
    date: "2026-08-27",
  },
  {
    repository: "mlflow/mlflow",
    pullRequest: 25378,
    title: "Add JSON and YAML editing for evaluation records",
    status: "draft",
    date: "2026-08-26",
  },
  {
    repository: "career-ops-hq/career-ops",
    pullRequest: 3264,
    title: "Handle quoted angle brackets in HTML parsing",
    status: "merged",
    date: "2026-08-25",
  },
  {
    repository: "CycloneDX/cyclonedx-python",
    pullRequest: 1123,
    title: "Add opt-in isolated environment path detection",
    status: "closed",
    date: "2026-10-28",
  },
  {
    repository: "CycloneDX/cyclonedx-python",
    pullRequest: 1122,
    title: "Record sources for component metadata",
    status: "draft",
    date: "2026-10-16",
  },
  {
    repository: "sigstore/sigstore-python",
    pullRequest: 1944,
    title: "Add a timeout to the Rekor v2 client",
    status: "closed",
    date: "2026-11-05",
  },
  {
    repository: "apache/datafusion",
    pullRequest: 24738,
    title: "Refresh parser settings between query files",
    summary: "Refreshes SQL parser options for each test file so preceding SET commands take effect.",
    status: "merged",
    date: "2026-09-27",
  },
  {
    repository: "apache/datafusion",
    pullRequest: 24713,
    title: "Preserve narrowing TRY_CAST comparison semantics",
    status: "draft",
    date: "2026-08-26",
  },
  {
    repository: "apache/airflow",
    pullRequest: 69226,
    title: "Fix the Cloud Functions operator docs link",
    status: "merged",
    date: "2026-10-17",
  },
  {
    repository: "sqlfluff/sqlfluff",
    pullRequest: 8052,
    title: "Parse SparkSQL SET literal lists",
    status: "merged",
    date: "2026-07-05",
  },
  {
    repository: "alteryx/featuretools",
    pullRequest: 2774,
    title: "Validate query_by_values inputs",
    status: "open",
    date: "2026-06-30",
  },
  {
    repository: "aeon-toolkit/aeon",
    pullRequest: 3762,
    title: "Stabilize the HIVE-COTE lifecycle test",
    summary: "Seeds generated classification data and guarantees enough samples per label for the full HIVE-COTE fit.",
    status: "merged",
    date: "2026-08-28",
  },
  {
    repository: "holoviz/panel",
    pullRequest: 8743,
    title: "Fix DatetimeSlider same-day bounds",
    summary: "Preserves times when normalizing DatetimeSlider bounds, so same-day ranges keep their start and end times.",
    status: "merged",
    date: "2026-10-12",
  },
  {
    repository: "holoviz/panel",
    pullRequest: 8736,
    title: "Release pane models when deleting GridSpec cells",
    status: "merged",
    date: "2026-08-26",
  },
  {
    repository: "posit-dev/py-shiny",
    pullRequest: 2468,
    title: "Make checkbox assertions order-independent",
    status: "closed",
    date: "2026-11-30",
  },
  {
    repository: "posit-dev/py-shiny",
    pullRequest: 2278,
    title: "Fail documentation builds on missing API examples",
    status: "merged",
    date: "2026-07-06",
  },
  {
    repository: "holoviz/panel",
    pullRequest: 8660,
    title: "Fix repeated URL synchronization mappings",
    status: "merged",
    date: "2026-07-06",
  },
  {
    repository: "has2k1/plotnine",
    pullRequest: 1092,
    title: "Fix facet-grid categorical missing IDs",
    status: "merged",
    date: "2026-07-03",
  },
  {
    repository: "statsmodels/statsmodels",
    pullRequest: 9881,
    title: "Document GLS other_results",
    status: "merged",
    date: "2026-07-01",
  },
  {
    repository: "StingraySoftware/stingray",
    pullRequest: 980,
    title: "Fix the vectorized boolean signature",
    status: "closed",
    date: "2026-11-26",
  },
  {
    repository: "vega/vegafusion",
    pullRequest: 590,
    title: "Allow window transforms without fields",
    status: "draft",
    date: "2026-07-01",
  },
  {
    repository: "holoviz/panel",
    pullRequest: 8659,
    title: "Fix FileDownload color styling",
    status: "draft",
    date: "2026-07-01",
  },
  {
    repository: "holoviz-dev/nbsite",
    pullRequest: 360,
    title: "Use gallery title mappings for item pages",
    status: "draft",
    date: "2026-07-01",
  },
];

export function pullRequestUrl({ repository, pullRequest }: OpenSourceContribution) {
  return `https://github.com/${repository}/pull/${pullRequest}`;
}

const FEATURED_CONTRIBUTION_URLS = [
  "https://github.com/apache/datafusion/pull/24738",
  "https://github.com/holoviz/panel/pull/8743",
  "https://github.com/aeon-toolkit/aeon/pull/3762",
];

export const FEATURED_CONTRIBUTIONS = FEATURED_CONTRIBUTION_URLS.map((url) => {
  const contribution = ALL_CONTRIBUTIONS.find((item) => pullRequestUrl(item) === url);
  if (!contribution) throw new Error(`Featured contribution is not tracked: ${url}`);
  return { ...contribution, url };
});

export const MERGED_CONTRIBUTION_COUNT = ALL_CONTRIBUTIONS.filter(
  (item) => item.status === "merged",
).length;
