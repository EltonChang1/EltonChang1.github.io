import { useEffect } from "react";
import { Link, Route, Routes } from "react-router-dom";

import { SiteLayout } from "@/components/site-layout";
import { Button } from "@/components/ui/button";
import { InnerPageHero } from "@/components/ui/inner-page-hero";
import {
  COT_MONITORING_PAGE_PATH,
  RESEARCH_PAGE_PATH,
  RESEARCH_PROPOSAL_PAGE_PATH,
} from "@/constants/research";
import { RESUME_PAGE_PATH } from "@/constants/resume";
import { CladumPage } from "@/pages/cladum-page";
import { CotMonitoringPage } from "@/pages/cot-monitoring-page";
import { HomePage } from "@/pages/home-page";
import { OpenSourcePage } from "@/pages/open-source-page";
import { ProjectsPage } from "@/pages/projects-page";
import { ResearchPage } from "@/pages/research-page";
import { ResearchProposalPage } from "@/pages/research-proposal-page";
import { ResumeDetailPage, ResumePage } from "@/pages/resume-page";

function NotFoundPage() {
  useEffect(() => {
    document.title = "Page not found — Elton Chang";
  }, []);

  return (
    <InnerPageHero title="Page not found">
      <Button asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </InnerPageHero>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cladum" element={<CladumPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/open-source" element={<OpenSourcePage />} />
        <Route path={RESEARCH_PAGE_PATH} element={<ResearchPage />} />
        <Route path={COT_MONITORING_PAGE_PATH} element={<CotMonitoringPage />} />
        <Route path={RESEARCH_PROPOSAL_PAGE_PATH} element={<ResearchProposalPage />} />
        <Route path={RESUME_PAGE_PATH} element={<ResumePage />} />
        <Route path={`${RESUME_PAGE_PATH}/:resumeSlug`} element={<ResumeDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
