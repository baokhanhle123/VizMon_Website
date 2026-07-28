import { AnimatedSection, Card, SectionTitle, StatCard } from "@/components/ui";
import {
  MLFA_LEVELS,
  MLFA_METRICS,
  TEMPOGUIDE_METRICS,
  TEMPOGUIDE_SLICES,
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function ResearchSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section
      id="research"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionTitle
            title={t("research.title")}
            subtitle={t("research.subtitle")}
          />
        </AnimatedSection>

        {/* Contribution 1 — the measuring instrument. */}
        <AnimatedSection delay={100}>
          <Card className="md:p-8">
            <p className="font-mono text-mono-sm text-primary">
              {t("research.mlfa.label")}
            </p>
            <h3 className="mt-2 text-h3 text-foreground">
              {t("research.mlfa.title")}
            </h3>
            <p className="mt-4 max-w-4xl text-foreground-secondary">
              {t("research.mlfa.description")}
            </p>

            <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {MLFA_LEVELS.map((level) => (
                <Card as="li" key={level.id} nested>
                  <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-mono-sm text-primary">
                    {level.id}
                  </span>
                  <h4 className="mt-3 text-h4 text-foreground">
                    {t(`research.mlfa.levels.${level.key}.title`)}
                  </h4>
                  <p className="mt-2 text-small text-foreground-secondary">
                    {t(`research.mlfa.levels.${level.key}.description`)}
                  </p>
                </Card>
              ))}
            </ol>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-8 lg:grid-cols-4">
              {MLFA_METRICS.map((metric) => (
                <div key={metric.key}>
                  <dt className="sr-only">{t(`research.mlfa.metrics.${metric.key}`)}</dt>
                  <dd>
                    <StatCard
                      bare
                      value={metric.value}
                      label={t(`research.mlfa.metrics.${metric.key}`)}
                    />
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 border-l-2 border-primary pl-5 text-foreground-secondary">
              {t("research.mlfa.finding")}
            </p>
          </Card>
        </AnimatedSection>

        {/* Contribution 2 — the method that came out of it. */}
        <AnimatedSection delay={200} className="mt-6">
          <Card className="md:p-8">
            <p className="font-mono text-mono-sm text-secondary">
              {t("research.tempoguide.label")}
            </p>
            <h3 className="mt-2 text-h3 text-foreground">
              {t("research.tempoguide.title")}
            </h3>
            <p className="mt-4 max-w-4xl text-foreground-secondary">
              {t("research.tempoguide.description")}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {TEMPOGUIDE_METRICS.map((metric) => (
                <div key={metric.key}>
                  <dt className="sr-only">
                    {t(`research.tempoguide.metrics.${metric.key}`)}
                  </dt>
                  <dd>
                    <StatCard
                      bare
                      value={metric.value}
                      tone={metric.tone}
                      label={t(`research.tempoguide.metrics.${metric.key}`)}
                    />
                  </dd>
                </div>
              ))}
            </dl>

            {/* The temporal/control comparison, shown as before → after so the
                control slice is visibly not a regression. */}
            <div className="mt-8 border-t border-border pt-8">
              <h4 className="text-h4 text-foreground">
                {t("research.tempoguide.slicesTitle")}
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {TEMPOGUIDE_SLICES.map((slice) => (
                  <Card as="li" key={slice.key} nested className="flex items-baseline gap-4">
                    <span className="grow text-foreground-secondary">
                      {t(`research.tempoguide.slices.${slice.key}`)}
                    </span>
                    <span className="font-mono text-small text-foreground-muted line-through">
                      {slice.baseline}
                    </span>
                    <span aria-hidden="true" className="text-foreground-muted">
                      →
                    </span>
                    <span className="font-mono text-h4 text-secondary">
                      {slice.value}
                    </span>
                  </Card>
                ))}
              </ul>
              <p className="mt-3 text-small text-foreground-muted">
                {t("research.tempoguide.sliceBaseline")}: GPT-4o-mini
              </p>
            </div>

            <p className="mt-8 border-l-2 border-secondary pl-5 text-foreground-secondary">
              {t("research.tempoguide.finding")}
            </p>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
