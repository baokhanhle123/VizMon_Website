import { AnimatedSection, BrowserFrame, Button, StatCard } from "@/components/ui";
import { HERO_METRICS, HERO_SCREEN } from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

/**
 * Server Component: no state, no interaction, so it renders once at build
 * time and ships no JavaScript. Only the pieces that genuinely need the
 * client (the navbar's scroll state, the showcase's scroller) are client
 * components.
 */
export default function HeroSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border px-4 pt-32 pb-20 md:px-8 md:pt-40 md:pb-28"
    >
      {/* Decorative wash so the hero does not read as a flat slab. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-surface)" }}
      />

      <div className="section-container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 font-mono text-mono-sm tracking-wide text-primary">
            {t("hero.eyebrow")}
          </p>
          <h1 className="text-display-sm tracking-tight text-foreground md:text-display-md">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground-secondary">
            {t("hero.subtitle")}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="#agent" size="lg">
              {t("hero.primaryCta")}
            </Button>
            <Button href="#results" size="lg" variant="secondary">
              {t("hero.secondaryCta")}
            </Button>
          </div>
        </div>

        <AnimatedSection delay={150} className="mt-16">
          <BrowserFrame
            src={HERO_SCREEN.src}
            alt={t("hero.screenAlt")}
            width={HERO_SCREEN.width}
            height={HERO_SCREEN.height}
            priority
            className="mx-auto max-w-5xl"
          />
        </AnimatedSection>

        <AnimatedSection delay={250} className="mt-16">
          <dl className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              // StatCard renders <p> elements, so the <dt>/<dd> pairing is
              // expressed here rather than inside it — a definition list is
              // the honest markup for "number, and what it measures".
              <div
                key={metric.key}
                className="rounded-card border border-border bg-surface p-6"
              >
                <dt className="sr-only">{t(`hero.metrics.${metric.key}`)}</dt>
                <dd>
                  <StatCard
                    bare
                    value={metric.value}
                    tone={metric.tone}
                    label={t(`hero.metrics.${metric.key}`)}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </AnimatedSection>
      </div>
    </section>
  );
}
