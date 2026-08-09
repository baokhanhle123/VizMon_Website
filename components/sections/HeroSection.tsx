import { AnimatedSection, Button, HeroTerminal, StatCard } from "@/components/ui";
import { HERO_METRICS } from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

/**
 * Server Component. The only client code below the fold of this section is
 * `<HeroTerminal>`, which owns the case cycle; everything else renders once at
 * build time and ships no JavaScript.
 */
export default function HeroSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border px-4 pt-28 pb-20 md:px-8 md:pt-32 md:pb-24"
    >
      {/* Decorative wash so the hero does not read as a flat slab. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-surface)" }}
      />

      <div className="section-container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-mono-sm tracking-widest text-primary uppercase">
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-6 font-serif text-display-sm tracking-tight text-balance text-foreground md:text-display-md">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-foreground-secondary">
            {t("hero.subtitle")}
          </p>
        </div>

        <AnimatedSection delay={150} className="mt-10">
          <HeroTerminal />
        </AnimatedSection>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="#agent" size="lg">
            {t("hero.primaryCta")}
          </Button>
          <Button href="#results" size="lg" variant="secondary">
            {t("hero.secondaryCta")}
          </Button>
        </div>

        {/* One quiet row rather than four cards: these are supporting figures,
            and the terminal above is what the section is actually saying. Each
            number is restated where it is earned, in `#results`. */}
        <AnimatedSection delay={250} className="mt-16">
          <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-x-8 gap-y-8 border-t border-border pt-10 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              // StatCard renders <p> elements, so the <dt>/<dd> pairing is
              // expressed here rather than inside it — a definition list is
              // the honest markup for "number, and what it measures".
              <div key={metric.key}>
                <dt className="sr-only">{t(`hero.metrics.${metric.key}`)}</dt>
                <dd>
                  <StatCard
                    bare
                    size="sm"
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
