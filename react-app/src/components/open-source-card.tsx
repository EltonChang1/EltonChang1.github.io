import {
  ArrowUpRight,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CONTRIBUTION_STATUS_LABELS,
  pullRequestUrl,
  type OpenSourceContribution,
} from "@/data/open-source";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function OpenSourceCard({
  contribution,
}: {
  contribution: OpenSourceContribution;
}) {
  const merged = contribution.status === "merged";
  const closed = contribution.status === "closed";
  const draft = contribution.status === "draft";
  const StatusIcon = merged
    ? GitMerge
    : closed
      ? GitPullRequestClosed
      : GitPullRequest;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <a
          href={`https://github.com/${contribution.repository}`}
          target="_blank"
          rel="noreferrer"
          className="min-w-0 break-words text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          {contribution.repository}
        </a>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 gap-1.5",
            merged
              ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : closed
                ? "border-border text-muted-foreground"
                : draft
                  ? "border-amber-600/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                  : "border-sky-600/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
          )}
        >
          <StatusIcon aria-hidden="true" className="h-3.5 w-3.5" />
          {CONTRIBUTION_STATUS_LABELS[contribution.status]}
        </Badge>
      </div>

      <h3 className="mb-2 text-xl font-semibold leading-snug text-foreground">
        {contribution.title}
      </h3>
      <p className="mb-5 flex-1 leading-relaxed text-muted-foreground">
        {contribution.summary}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
        <time dateTime={contribution.date} className="text-sm text-muted-foreground">
          {dateFormat.format(new Date(contribution.date))}
        </time>
        <Button size="sm" variant="outline" asChild>
          <a
            href={pullRequestUrl(contribution)}
            target="_blank"
            rel="noreferrer"
          >
            PR #{contribution.pullRequest}
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </Button>
      </div>
    </article>
  );
}
