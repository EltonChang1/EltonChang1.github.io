export const TACTILE_ULTIMATE_OBJECTIVE =
  "A physics engine that uses spatially registered surface properties to predict vibration, contact force, and object motion.";

export const PROPOSAL_SECTIONS = [
  { id: "question", label: "Research question" },
  { id: "context", label: "Context" },
  { id: "completed", label: "Completed work" },
  { id: "aims", label: "Specific aims" },
  { id: "evaluation", label: "Evaluation" },
  { id: "milestones", label: "Milestones" },
  { id: "feasibility", label: "Feasibility" },
  { id: "references", label: "References" },
] as const;

export const COMPLETED_WORK = [
  {
    title: "Brief-touch prediction",
    status: "Recorded-data development",
    description:
      "Built a Python and PyTorch pipeline that predicts vibration spectra. Verification reproduced 1,878 sensor windows and 22 prediction arrays. Retrieval led the encoder on reused development specimens. Twenty reserved specimens remain untested.",
    sources: [
      { label: "Study and code", url: "https://github.com/EltonChang1/tactile-contact-research" },
      { label: "Verification", url: "https://github.com/EltonChang1/tactile-contact-research/blob/main/docs/matched_validation_review.md" },
    ],
  },
  {
    title: "Contact mechanics",
    status: "Software and synthetic pilot",
    description:
      "Implemented eight force estimators and controls, calibrated-data import, and stopping and release calculations. A 450-trial synthetic pilot exercised the pipeline. Physical force and free-motion validation are pending.",
    sources: [
      { label: "Code and report", url: "https://github.com/EltonChang1/brief-touch-mechanics/blob/main/docs/execution-report.md" },
    ],
  },
  {
    title: "Squid collection stack",
    status: "Software and mechanical design",
    description:
      "Built RP2040 firmware, ROS 2 publishers, MCAP logging, synchronization tests, and mechanical design files. Assembly, calibration, and acquisition performance still need physical verification.",
    sources: [
      { label: "Collection stack", url: "https://github.com/EltonChang1/squid" },
      { label: "Verification scope", url: "https://github.com/EltonChang1/squid/blob/main/docs/verification.md" },
    ],
  },
  {
    title: "Data foundations",
    status: "Tools and proposed protocol",
    description:
      "Built tactile data tools, dataset adapters, and Open X-Embodiment interfaces. Drafted a synchronized-contact collection protocol. Physical data collection and tactile policy training remain future work.",
    sources: [
      { label: "Data toolkit", url: "https://github.com/EltonChang1/tactile-data-toolkit" },
      { label: "Protocol proposal", url: "https://github.com/EltonChang1/tactile-collection-standard/blob/main/docs/PROPOSAL.md" },
    ],
  },
] as const;

export const RESEARCH_AIMS = [
  {
    title: "Calibrate contact prediction",
    description:
      "Collect calibrated data and test whether brief touch improves vibration and tangential-force prediction on unseen surfaces and motions.",
  },
  {
    title: "Represent an object's surface",
    description:
      "Map local tactile and mechanical properties onto a 3D object. Estimate uncertainty and evaluate on held-out surface locations.",
  },
  {
    title: "Predict the consequences of actions",
    description:
      "Connect surface maps to a physics engine. Validate free sliding and stopping before testing whether the model can move an object to a target.",
  },
] as const;

export const EVALUATION_PLAN = [
  {
    output: "Vibration",
    comparison: "Retrieval, regression, encoder; matched support budgets",
    measures: "Log-spectrum MAE and relative RMS-amplitude error; unseen specimens/actions",
  },
  {
    output: "Contact force",
    comparison: "Global friction; conditions/force-only vs tactile-assisted estimators; wrong-support controls",
    measures: "Group-balanced force MAE (N); whole-surface and session holdouts",
  },
  {
    output: "Motion and task",
    comparison: "Constant-friction dynamics and the coupled contact model",
    measures: "Trajectory, stopping and target error (mm); task success and runtime",
  },
] as const;

export const RESEARCH_MILESTONES = [
  {
    title: "Freeze the vibration benchmark",
    exit: "Fix the input and scoring rules, complete familiar-condition coverage, and evaluate the 20 reserved specimens.",
  },
  {
    title: "Measure one controlled contact pair",
    exit: "Calibrate force, position and timing; collect repeatable sliding trials with one known pad and registered surface.",
  },
  {
    title: "Validate one reusable asset",
    exit: "Compare predicted and measured motion in independent trials, then evaluate one slide-to-target task.",
  },
  {
    title: "Expand to a tactile world",
    exit: "After asset-level validation, add objects with varied surfaces and evaluate room scenes and multi-step rollouts.",
  },
] as const;

export const RESEARCH_RISKS = [
  {
    title: "Ambiguous contact parameters",
    response: "Control pad, geometry and load; add measurements when friction cannot be separated from contact conditions.",
  },
  {
    title: "Weak generalization",
    response: "Keep the strongest simple baseline and narrow the asset scope if learned models fail on held-out data.",
  },
  {
    title: "Simulation mismatch",
    response: "Calibrate independently; retain a prediction benchmark if coupling does not improve physical task outcomes.",
  },
] as const;

export const SCIENTIFIC_REFERENCES = [
  { title: "Touch and Go", year: "2022", description: "Human-collected paired vision and touch in natural environments.", url: "https://touch-and-go.github.io/" },
  { title: "Sparsh", year: "2024", description: "Self-supervised representations and benchmarks for vision-based tactile sensors.", url: "https://sparsh-ssl.github.io/" },
  { title: "TacSL", year: "2024, revised 2025", description: "Visuotactile sensor simulation and learning for contact-rich manipulation.", url: "https://arxiv.org/abs/2408.06506" },
  { title: "ContactWorld", year: "2026, preprint", description: "Representation comparisons for vision-tactile world models and predictive planning.", url: "https://arxiv.org/abs/2606.13877" },
  { title: "Tactile literature catalog", year: "2026", description: "99 papers on tactile sensing, contact mechanics, world models, and simulation.", url: "https://github.com/EltonChang1/tactile-contact-research/blob/main/docs/paper_dictionary.md" },
] as const;
