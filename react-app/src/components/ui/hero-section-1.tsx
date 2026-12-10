import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

import { BrandHomeLink } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { AI_SAFETY_PROPOSALS_PATH, RESEARCH_PAGE_PATH } from "@/constants/research";
import { RESUME_PAGE_PATH, RESUME_PDF_URL } from "@/constants/resume";
import { SITE_EMAIL } from "@/constants/social";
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
    <>
      <HeroHeader />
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
                    to="/projects#amos"
                    className="group bg-muted hover:bg-background dark:hover:border-t-border mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 shadow-md shadow-black/5 transition-all duration-300 dark:border-t-white/5 dark:shadow-zinc-950"
                  >
                    <span className="text-foreground text-sm">
                      Now: co-founding AMOS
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
                    Engineer, founder, and recent Carnegie Mellon grad. I build
                    software that shows its work: AI analysis that cites its
                    evidence, risk scores that explain themselves, and tools I
                    actually use.
                  </p>
                  <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
                    I’m a{" "}
                    <Link
                      to="/cladum"
                      className="rounded-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                      Co-Founder of Cladum
                    </Link>
                    , a simulator for robotic touch.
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
    </>
  );
}

const menuItems = [
  { name: "Home", to: "/" as const },
  { name: "Projects", to: "/projects" as const },
  { name: "Open Source", to: "/open-source" as const },
  { name: "Research", to: RESEARCH_PAGE_PATH },
  { name: "Résumé", to: RESUME_PAGE_PATH },
  { name: "Contact", to: "/#contact" as const },
];

function HeroHeader() {
  const [menuState, setMenuState] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <nav
        aria-label="Main navigation"
        data-state={menuState ? "active" : undefined}
        className="group fixed inset-x-0 top-0 z-20 w-full px-2 pt-[max(0.25rem,env(safe-area-inset-top,0px))]"
      >
        <div
          className={cn(
            "mx-auto max-w-6xl px-6 transition-all duration-300 xl:px-12",
            isScrolled ? "mt-1.5" : "mt-0",
            isScrolled &&
              "max-w-4xl rounded-2xl border border-border/80 bg-background/50 backdrop-blur-lg lg:px-5"
          )}
        >
          <div
            className={cn(
              "relative flex flex-wrap items-center justify-between gap-6 py-2 lg:gap-4 lg:py-3",
              isScrolled && "gap-3 py-1.5 lg:gap-4 lg:py-2",
            )}
          >
            <div className="flex w-full justify-between lg:w-auto lg:shrink-0">
              <BrandHomeLink
                logoClassName={cn(
                  "transition-[height,max-width,opacity] duration-300 ease-out",
                  isScrolled
                    ? "h-9 max-w-[min(170px,40vw)] opacity-100 sm:h-10 md:h-10 lg:h-10"
                    : "drop-shadow-sm lg:max-w-[200px] xl:max-w-[240px]",
                )}
              />

              <button
                type="button"
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState ? "Close menu" : "Open menu"}
                aria-expanded={menuState}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="m-auto size-6 duration-200 group-data-[state=active]:scale-0 group-data-[state=active]:rotate-180 group-data-[state=active]:opacity-0" />
                <X className="absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200 group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100" />
              </button>
            </div>

            <div className="hidden lg:block lg:shrink-0">
              <ul className="flex gap-4 whitespace-nowrap text-sm xl:gap-6">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.to}
                      className="text-muted-foreground hover:text-accent-foreground block duration-150"
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-border/80 bg-background p-6 shadow-2xl shadow-zinc-300/20 group-data-[state=active]:block md:flex-nowrap dark:shadow-none lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:lg:bg-transparent">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.to}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                        onClick={() => setMenuState(false)}
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className={cn(isScrolled && "lg:hidden")}
                >
                  <a href={RESUME_PDF_URL} download>
                    <span>Download PDF</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className={cn(isScrolled && "lg:hidden")}
                >
                  <a
                    href="https://github.com/EltonChang1"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>GitHub</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className={cn(isScrolled ? "lg:inline-flex" : "hidden")}
                >
                  <a href={`mailto:${SITE_EMAIL}`}>
                    <span>Email me</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
