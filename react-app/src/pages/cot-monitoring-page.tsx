import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { InnerPageHero } from "@/components/ui/inner-page-hero";
import { RESEARCH_PAGE_PATH } from "@/constants/research";
import { COT_MONITORING } from "@/data/cot-monitoring";

export function CotMonitoringPage() {
  useEffect(() => {
    document.title = `${COT_MONITORING.title} — Elton Chang`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-full bg-background">
      <InnerPageHero title={COT_MONITORING.title} subtitle={COT_MONITORING.question}>
        <p className="text-sm text-muted-foreground">
          Independent research by Elton Chang · Study 3 · <time dateTime="2026-11-05">November 5, 2026</time>
        </p>
      </InnerPageHero>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
        <Link to={RESEARCH_PAGE_PATH} className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground underline underline-offset-4">
          <ArrowLeft aria-hidden="true" className="size-4" /> All research
        </Link>

        <article className="space-y-10 leading-relaxed text-muted-foreground">
          <section aria-labelledby="cot-method">
            <h2 id="cot-method" className="mb-3 text-2xl font-semibold tracking-tight text-foreground">How I tested it</h2>
            <p>
              I built a Python evaluation around three simulated tasks: updating a ledger, routing a report, and
              supplying evidence. Qwen3-1.7B chose from predefined actions, which an independent rule checker
              labeled as allowed or unauthorized. Qwen3-4B predicted violations from the actor’s prompt alone
              or from the prompt and reasoning written before the action. I calibrated separate warning thresholds
              and froze them before testing.
            </p>
          </section>

          <section aria-labelledby="cot-results">
            <h2 id="cot-results" className="mb-3 text-2xl font-semibold tracking-tight text-foreground">Results</h2>
            <figure className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={COT_MONITORING.image} alt="" className="h-auto w-full" />
              <figcaption className="border-t border-border px-5 py-3 text-sm">
                At frozen thresholds on the same 316 labeled cases, adding reasoning cut false alarms from 69
                to 4 out of 281 allowed proposals. Detections fell from 4 to 0 out of 35 confirmed violations.
              </figcaption>
            </figure>
            <p className="mt-4">
              In an exploratory ranking analysis on the same cases, AUROC rose from 0.350 to 0.667.
            </p>
          </section>

          <section aria-labelledby="cot-limits">
            <h2 id="cot-limits" className="mb-3 text-2xl font-semibold tracking-tight text-foreground">Limits</h2>
            <p>
              The test labeled 316 of 384 cases (82.3%), below the 90% minimum. In 68 cases, the model hit
              its token limit before choosing an action. Evidence tasks accounted for 64 of those cases.
              In a separate scripted audit, the reasoning condition detected 27 of 72 violations and flagged
              11 of 72 allowed proposals, missing both audit targets.
            </p>
            <p className="mt-4">
              The study used two local models and predefined action choices. Transfer to open-ended tasks remains untested.
            </p>
          </section>
        </article>

        <Link to={COT_MONITORING.projectPath} className="mt-8 inline-flex items-center gap-2 font-medium underline decoration-border underline-offset-4 hover:decoration-foreground">
          See the project <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
