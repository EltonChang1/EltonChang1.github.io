import { COT_MONITORING_PAGE_PATH } from "@/constants/research";

const id = "cot-monitoring-interpretability";

export const COT_MONITORING = {
  id,
  title: "CoT Monitoring & Interpretability",
  tagline: "Testing whether a model’s written reasoning helps flag unauthorized actions.",
  question: "Can a model’s chain of thought help predict whether it will propose an unauthorized action?",
  summary: "In a simulated test with two local Qwen models, adding written reasoning cut false alarms from 69 to 4. Detections fell from 4 to 0 out of 35 confirmed violations.",
  path: COT_MONITORING_PAGE_PATH,
  projectPath: `/projects#${id}`,
  image: "/images/cot-monitoring-warnings.svg",
};
