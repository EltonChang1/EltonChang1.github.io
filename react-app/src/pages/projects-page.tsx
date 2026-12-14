import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  CircleCheck,
  Clock,
  Code2,
  FlaskConical,
  LineChart,
  ShieldCheck,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InnerPageHero } from "@/components/ui/inner-page-hero";
import { PROJECTS, type ProjectDefinition, type StatIcon } from "@/data/projects";
import { renderInline } from "@/lib/inline-markdown";
import { cn } from "@/lib/utils";

const statIcons: Record<StatIcon, typeof LineChart> = {
  chart: LineChart,
  flask: FlaskConical,
  check: CircleCheck,
  code: Code2,
  clock: Clock,
  shield: ShieldCheck,
};

function ExpandedPanel({ project, onClose }: { project: ProjectDefinition; onClose: () => void }) {
  const details = project.expanded;

  return (
    <div className="mt-4 rounded-2xl border border-border bg-card p-6 shadow-md md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
          {details.title}
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full"
          onClick={onClose}
          aria-label={`Close ${project.card.title} details`}
        >
          <X aria-hidden="true" className="size-5" />
        </Button>
      </div>

      {details.overviewParagraphs?.map((paragraph) => (
        <p key={paragraph} className="mb-4 text-muted-foreground">
          {renderInline(paragraph)}
        </p>
      ))}

      {details.featureList && (
        <ul className="mb-6 list-disc space-y-2 pl-5 text-muted-foreground">
          {details.featureList.map((item) => (
            <li key={item}>{renderInline(item)}</li>
          ))}
        </ul>
      )}

      {details.findingsList && (
        <div className="mb-6">
          <h4 className="mb-2 font-semibold text-foreground">Findings</h4>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {details.findingsList.map((item) => (
              <li key={item}>{renderInline(item)}</li>
            ))}
          </ul>
        </div>
      )}

      {details.screenshots.length > 0 && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.screenshots.map((shot) => (
            <figure
              key={shot.src}
              className="overflow-hidden rounded-xl border border-border/80 bg-muted/20"
            >
              <img
                src={shot.src}
                alt=""
                className="aspect-video w-full object-contain"
                loading="lazy"
              />
              <figcaption className="p-3 text-center text-sm text-muted-foreground">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {details.links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {details.links.map(({ label, href, external }) => (
            <Button key={href} size="sm" variant="outline" asChild>
              {external || href.startsWith("https://") ? (
                <a href={href} target="_blank" rel="noreferrer">{label}</a>
              ) : href.endsWith(".html") ? (
                <a href={href}>{label}</a>
              ) : (
                <Link to={href}>{label}</Link>
              )}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectsPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Projects — Elton Chang";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="bg-background">
      <InnerPageHero
        title="Projects"
        subtitle="Robotic touch, AI evaluation, and software I’ve built."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 md:py-16">
        {PROJECTS.map((project) => {
          const { id, card } = project;
          const isExpanded = hash === `#${id}` || hash === `#project-${id}`;
          const panelId = `${id}-details`;
          const toggleId = `${id}-details-toggle`;
          const close = () => {
            navigate({ hash: "" }, { replace: true });
          };

          return (
            <section
              key={id}
              id={`project-${id}`}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-24"
            >
              <div
                className={cn(
                  "relative grid gap-6 rounded-2xl border border-border/80 bg-card p-6 text-left shadow-sm transition-shadow hover:shadow-md md:p-8",
                  card.image && "md:grid-cols-[1fr_1.25fr]",
                  isExpanded && "ring-2 ring-primary/40",
                )}
              >
                {card.image && (
                  <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/20">
                    <img
                      src={card.image}
                      alt=""
                      className={cn(
                        "aspect-video w-full md:aspect-auto md:h-full md:min-h-[200px]",
                        card.imageFit === "contain" ? "object-contain" : "object-cover object-top",
                      )}
                      loading="lazy"
                    />
                  </div>
                )}
                <div>
                  <h2 id={`${id}-title`} className="mb-2 text-2xl font-semibold text-foreground">
                    {card.title}
                  </h2>
                  <p className="mb-2 text-sm font-medium text-primary">{card.tagline}</p>
                  <p className="mb-3 text-muted-foreground">{renderInline(card.description)}</p>
                  <div className="flex flex-wrap gap-2">
                    {card.tech.map((technology) => (
                      <Badge key={technology} variant="secondary">{technology}</Badge>
                    ))}
                  </div>
                  {card.stats.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                      {card.stats.map(({ label, icon }) => {
                        const Icon = statIcons[icon];
                        return (
                          <li key={label} className="flex items-center gap-2">
                            <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                            <span>{label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  <Button
                    id={toggleId}
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="-ml-3 mt-3 after:absolute after:inset-0"
                    aria-controls={panelId}
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? "Hide" : "Show"} ${card.title} details`}
                    onClick={() => {
                      if (isExpanded) {
                        close();
                      } else {
                        navigate({ hash: `#${id}` });
                      }
                    }}
                  >
                    {isExpanded ? "Hide details" : "Show details"}
                    <ChevronDown aria-hidden="true" className={cn(isExpanded && "rotate-180")} />
                  </Button>
                </div>
              </div>

              <div id={panelId} hidden={!isExpanded}>
                {isExpanded && (
                  <ExpandedPanel
                    project={project}
                    onClose={() => {
                      document.getElementById(toggleId)?.focus();
                      close();
                    }}
                  />
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
