import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InnerPageHero } from "@/components/ui/inner-page-hero";

const CLADUM_URL = "https://cladum.com/";

export function CladumPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Cladum — Elton Chang";
    window.scrollTo({ top: 0, behavior: "instant" });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="bg-background">
      <InnerPageHero title="Cladum" subtitle="Simulation for robotic touch">
        <p className="mb-5 text-sm text-muted-foreground">Elton Chang, Co-Founder</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <a href={CLADUM_URL}>
              Visit Cladum <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={`${CLADUM_URL}demo/`}>
              Try the robot demo <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </InnerPageHero>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 md:space-y-14 md:py-16">
        <section aria-labelledby="cladum-purpose">
          <h2 id="cladum-purpose" className="mb-3 text-2xl font-semibold tracking-tight">
            Why simulate touch?
          </h2>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            Cladum is developing software to simulate how tactile sensors respond
            to contact. The goal is to help robotics teams generate synthetic
            touch data and study how robots can detect pressure or slip when
            handling objects.
          </p>
        </section>

        <section
          aria-labelledby="cladum-demo"
          className="grid items-center gap-6 md:grid-cols-[1fr_1.2fr] md:gap-10"
        >
          <div>
            <h2 id="cladum-demo" className="mb-3 text-2xl font-semibold tracking-tight">
              The browser demo
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Drive a two-armed robot in a virtual kitchen or lab. The MuJoCo demo
              shows simulated grip contact forces. Tactile rendering is in
              development, and the prototype sensor models still need validation
              against physical sensors.
            </p>
          </div>
          <img
            src="/images/cladum-demo.webp"
            alt="Simulated two-armed robot with open grippers facing a kitchen counter with cookware."
            width={1440}
            height={900}
            className="h-auto w-full rounded-2xl border border-border"
            loading="lazy"
          />
        </section>
      </div>
    </div>
  );
}
