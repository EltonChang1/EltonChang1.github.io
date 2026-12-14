import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InnerPageHero } from "@/components/ui/inner-page-hero";
import { AI_SAFETY_PROPOSALS_SECTION_ID } from "@/constants/research";
import { AI_SAFETY_PROPOSALS, RESEARCH_ENTRIES } from "@/data/research";

export function ResearchPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = "Research — Elton Chang";
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash]);

  return (
    <div className="min-h-full bg-background">
      <InnerPageHero
        title="Research"
        subtitle="AI oversight, data analysis, and tactile prediction."
        className="pb-10 md:pb-12 lg:pb-14"
      />

      <section
        id={AI_SAFETY_PROPOSALS_SECTION_ID}
        aria-labelledby="ai-safety-proposals-heading"
        className="mx-auto max-w-4xl scroll-mt-28 px-4 pt-10 sm:px-6 md:pt-14"
      >
        <h2
          id="ai-safety-proposals-heading"
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Proposed AI safety experiments
        </h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {AI_SAFETY_PROPOSALS.map((proposal) => (
            <li key={proposal.id}>
              <article
                id={proposal.id}
                aria-labelledby={`${proposal.id}-heading`}
                className="h-full scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <h3
                  id={`${proposal.id}-heading`}
                  className="text-xl font-semibold tracking-tight text-foreground"
                >
                  {proposal.title}
                </h3>
                <p className="mt-4 font-medium leading-relaxed text-foreground">
                  {proposal.question}
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {proposal.method}
                </p>
                {proposal.protocolUrl && (
                  <Button size="sm" variant="outline" className="mt-5" asChild>
                    <a href={proposal.protocolUrl} target="_blank" rel="noreferrer">
                      Read the draft protocol
                    </a>
                  </Button>
                )}
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="research-projects-heading"
        className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16"
      >
        <h2
          id="research-projects-heading"
          className="mb-6 text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          Research projects
        </h2>
        <ul className="space-y-6">
          {RESEARCH_ENTRIES.map((entry) => (
            <li key={entry.id}>
              <article
                id={entry.id}
                aria-labelledby={`${entry.id}-heading`}
                className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {entry.kind}
                </p>
                <h3
                  id={`${entry.id}-heading`}
                  className="mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
                >
                  {entry.title}
                </h3>

                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {entry.links.map((link, linkIndex) => {
                    const primary = linkIndex === 0;
                    if (link.href.startsWith("https://")) {
                      return (
                        <Button
                          key={link.href}
                          size="sm"
                          variant={primary ? "default" : "outline"}
                          className="gap-1.5"
                          asChild
                        >
                          <a href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          </a>
                        </Button>
                      );
                    }
                    return (
                      <Button
                        key={link.href}
                        size="sm"
                        variant={primary ? "default" : "outline"}
                        className="gap-1.5"
                        asChild
                      >
                        <Link to={link.href}>
                          {link.label}
                          <ArrowRight aria-hidden="true" className="size-3.5" />
                        </Link>
                      </Button>
                    );
                  })}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
