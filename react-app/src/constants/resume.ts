/** Index of purpose-specific résumés, matching the site's shared navigation. */
export const RESUME_PAGE_PATH = "/resume";

/** Served from site root via Vite `public/` (file: `public/Elton_Chang_Resume.pdf`). */
export const RESUME_PDF_URL = "/Elton_Chang_Resume.pdf";

export type ResumeSlug =
  | "general"
  | "software-engineering"
  | "robotics"
  | "research"
  | "data-science";

export type ResumeVersion = {
  slug: ResumeSlug;
  title: string;
  purpose: string;
  pdfUrl: string;
  downloadFilename: string;
};

/** Each PDF is copied from its canonical, text-based résumé by the full builder. */
export const RESUME_VERSIONS: ResumeVersion[] = [
  {
    slug: "general",
    title: "General",
    purpose: "Software, infrastructure, and machine learning",
    pdfUrl: RESUME_PDF_URL,
    downloadFilename: "Elton_Chang_Resume.pdf",
  },
  {
    slug: "software-engineering",
    title: "Software Engineering",
    purpose: "Full-stack development, AI systems, and cloud infrastructure",
    pdfUrl: "/resumes/software-engineering.pdf",
    downloadFilename: "Elton_Chang_Software_Engineering_Resume.pdf",
  },
  {
    slug: "robotics",
    title: "Robotics Research",
    purpose: "Tactile prediction, contact mechanics, and model evaluation",
    pdfUrl: "/resumes/robotics.pdf",
    downloadFilename: "Elton_Chang_Robotics_Research_Resume.pdf",
  },
  {
    slug: "research",
    title: "Research Engineering",
    purpose: "C++ firmware, ROS 2, and reproducible experiments",
    pdfUrl: "/resumes/research.pdf",
    downloadFilename: "Elton_Chang_Research_Engineering_Resume.pdf",
  },
  {
    slug: "data-science",
    title: "Data Science",
    purpose: "Machine learning, data quality, and policy simulation",
    pdfUrl: "/resumes/data-science.pdf",
    downloadFilename: "Elton_Chang_Data_Science_Resume.pdf",
  },
];

export function resumePagePath(slug: ResumeSlug): string {
  return `${RESUME_PAGE_PATH}/${slug}`;
}

export function getResumeVersion(slug: string | undefined): ResumeVersion | undefined {
  return RESUME_VERSIONS.find((version) => version.slug === slug);
}
