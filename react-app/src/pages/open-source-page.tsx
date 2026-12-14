import { useEffect } from "react";
import { ArrowUpRight, Star } from "lucide-react";

import { IconGithub } from "@/components/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InnerPageHero } from "@/components/ui/inner-page-hero";
import {
  ALL_CONTRIBUTIONS,
  CONTRIBUTION_STATUS_LABELS,
  CONTRIBUTOR_REPOSITORIES,
  pullRequestUrl,
  REPOSITORY_STARS_CHECKED_AT,
} from "@/data/open-source";

const snapshotDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(REPOSITORY_STARS_CHECKED_AT));

const repositories = [...CONTRIBUTOR_REPOSITORIES]
  .sort(
    (a, b) =>
      Number(b.role === "Contributor") - Number(a.role === "Contributor") ||
      b.stars - a.stars ||
      a.repository.localeCompare(b.repository),
  )
  .map((repository) => ({
    ...repository,
    contributions: ALL_CONTRIBUTIONS.filter(
      (contribution) => contribution.repository === repository.repository,
    ).sort(
      (a, b) =>
        Number(b.status === "merged") - Number(a.status === "merged") ||
        b.date.localeCompare(a.date),
    ),
  }));

export function OpenSourcePage() {
  useEffect(() => {
    document.title = "Open Source — Elton Chang";
  }, []);

  return (
    <div className="bg-background">
      <InnerPageHero
        title="Open Source"
        subtitle="My upstream pull requests for AI inference, data tooling, and scientific Python."
      >
        <Button size="lg" variant="outline" asChild>
          <a
            href="https://github.com/EltonChang1"
            target="_blank"
            rel="noreferrer"
          >
            <IconGithub className="h-4 w-4" />
            GitHub profile
          </a>
        </Button>
      </InnerPageHero>

      <section className="border-b border-border/60 py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Repositories
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              GitHub statuses and star counts as of{" "}
              <time dateTime={REPOSITORY_STARS_CHECKED_AT}>
                {snapshotDate}
              </time>
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repositories.map((repository) => (
              <article
                key={repository.repository}
                className="min-w-0 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary">{repository.role}</Badge>
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                    <Star aria-hidden="true" className="h-4 w-4" />
                    {repository.stars.toLocaleString("en-US")}
                    <span className="sr-only">stars</span>
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  <a
                    href={`https://github.com/${repository.repository}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    {repository.project}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {repository.description}
                </p>
                <ul className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                  {repository.contributions.map((contribution) => (
                    <li
                      key={contribution.pullRequest}
                      className="flex items-start justify-between gap-2 text-sm"
                    >
                      <a
                        href={pullRequestUrl(contribution)}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium underline decoration-border underline-offset-4 hover:decoration-foreground"
                      >
                        {contribution.title}
                      </a>
                      <span className="shrink-0 text-xs leading-5 text-muted-foreground">
                        {CONTRIBUTION_STATUS_LABELS[contribution.status]}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
