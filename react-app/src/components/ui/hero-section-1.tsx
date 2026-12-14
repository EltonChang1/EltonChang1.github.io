import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { AI_SAFETY_PROPOSALS_PATH } from "@/constants/research";
import { RESUME_PAGE_PATH } from "@/constants/resume";
import { COT_MONITORING } from "@/data/cot-monitoring";
import { cn } from "@/lib/utils";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className={cn(
        "relative isolate min-h-[100svh] overflow-hidden bg-background",
        "flex flex-col justify-center pb-16 pt-24 md:pb-24 md:pt-32",
      )}
    >
      {/* Waving dots + grid live inside this section (same box as the hero copy) */}
      <div
        aria-hidden
        className="hero-dot-field pointer-events-none absolute inset-0 z-0"
      />
      <DottedSurface className="z-[1]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_100%_95%_at_50%_48%,transparent_28%,var(--background)_94%)] opacity-[0.16] dark:opacity-[0.22]"
      />
      <div className="relative z-[3] w-full min-w-0">
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_40%,var(--background)_95%)] opacity-55"
          />
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
              <AnimatedGroup variants={transitionVariants}>
                <Link
                  to="/cladum"
                  className="group bg-muted hover:bg-background dark:hover:border-t-border mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 shadow-md shadow-black/5 transition-all duration-300 dark:border-t-white/5 dark:shadow-zinc-950"
                >
                  <span className="text-foreground text-sm">
                    Co-Founder of Cladum
                  </span>
                  <span className="block h-4 w-0.5 border-l bg-white dark:border-background dark:bg-zinc-700" />

                  <div className="size-6 overflow-hidden rounded-full bg-background duration-500 group-hover:bg-muted">
                    <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                      <span className="flex size-6">
                        <ArrowRight className="m-auto size-3" />
                      </span>
                      <span className="flex size-6">
                        <ArrowRight className="m-auto size-3" />
                      </span>
                    </div>
                  </div>
                </Link>

                <h1
                  id="hero-heading"
                  className="mx-auto mt-8 max-w-4xl text-balance text-6xl md:text-7xl lg:mt-16 xl:text-[5.25rem]"
                >
                  Elton Chang
                </h1>
                <p className="mx-auto mt-8 max-w-2xl text-balance text-lg text-muted-foreground">
                  Engineer and founder. I build AI tools that trace their answers
                  to evidence and work on tactile simulation for robotics.
                </p>
              </AnimatedGroup>

              <AnimatedGroup
                variants={{
                  container: {
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.75,
                      },
                    },
                  },
                  ...transitionVariants,
                }}
                className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
              >
                <div className="rounded-[14px] border border-border/80 bg-foreground/10 p-0.5">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-xl px-5 text-base"
                  >
                    <Link to="/projects">
                      <span className="text-nowrap">View projects</span>
                    </Link>
                  </Button>
                </div>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="h-11 rounded-xl px-5"
                >
                  <Link to={RESUME_PAGE_PATH}>
                    <span className="text-nowrap">View résumé</span>
                  </Link>
                </Button>
              </AnimatedGroup>

              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3">
                {[
                  { to: AI_SAFETY_PROPOSALS_PATH, label: "AI safety research proposals" },
                  { to: COT_MONITORING.path, label: COT_MONITORING.title },
                ].map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {label}
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
