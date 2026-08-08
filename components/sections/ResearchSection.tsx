import {
  AnimatedSection,
  Card,
  Claim,
  Detail,
  SectionHeader,
  StatCard,
} from "@/components/ui";
import {
  MLFA_LEVELS,
  MLFA_METRICS,
  TEMPOGUIDE_METRICS,
  TEMPOGUIDE_SLICES,
  sectionOrdinal,
} from "@/constants";
import { cn, translate } from "@/utils";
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
          <SectionHeader
            ordinal={sectionOrdinal("research")}
            label={t("rail.research")}
            title={t("research.title")}
            deck={t("research.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100} className="mb-12">
          <Claim claim={t("research.claim")} />
          {/* Which of these two contributions is in the shipped product, and
              which is not. A reader deciding what to cite needs it stated. */}
          <p className="measure mt-6 text-small text-foreground-muted">
            {t("research.positioning")}
          </p>
        </AnimatedSection>

        {/* Contribution 1 — the measuring instrument. */}
        <AnimatedSection delay={150}>
          <Card className="md:p-8">
            <p className="font-mono text-mono-sm tracking-widest text-primary uppercase">
              {t("research.mlfa.label")}
            </p>
            <h3 className="mt-2 font-serif text-h3 text-foreground">
              {t("research.mlfa.title")}
            </h3>
            <p className="measure mt-4 text-foreground-secondary">
              {t("research.mlfa.description")}
            </p>
            <Detail summary={t("research.mlfa.detailLabel")} className="mt-6 max-w-2xl">
              <p>{t("research.mlfa.detail")}</p>
            </Detail>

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
                      size="sm"
                      value={metric.value}
                      label={t(`research.mlfa.metrics.${metric.key}`)}
                    />
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-l-2 border-primary pl-6">
              <p className="measure text-foreground-secondary">
                {t("research.mlfa.finding")}
              </p>
              <Detail summary={t("research.mlfa.findingDetailLabel")} className="mt-6 border-t-0 pt-0">
                <p>{t("research.mlfa.findingDetail")}</p>
              </Detail>
            </div>

            {/* Provenance, not body copy: the two cards draw on different
                documents, and a reader checking a number needs to know which
                one to open. */}
            <p className="measure mt-8 text-small text-foreground-muted">
              {t("research.mlfa.source")}
            </p>
          </Card>
        </AnimatedSection>

        {/* Contribution 2 — the method that came out of it. */}
        <AnimatedSection delay={200} className="mt-6">
          <Card className="md:p-8">
            <p className="font-mono text-mono-sm tracking-widest text-secondary uppercase">
              {t("research.tempoguide.label")}
            </p>
            <h3 className="mt-2 font-serif text-h3 text-foreground">
              {t("research.tempoguide.title")}
            </h3>
            <p className="measure mt-4 text-foreground-secondary">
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
                      size="sm"
                      value={metric.value}
                      tone={metric.tone}
                      label={t(`research.tempoguide.metrics.${metric.key}`)}
                    />
                  </dd>
                </div>
              ))}
            </dl>

            {/* The two slices carry different claims, so they are not rendered
                the same way. The temporal slice moved, and reads as a before →
                after. The control did not move, and that null is the result —
                striking through its baseline would assert a supersession the
                paired test explicitly fails to find. */}
            <div className="mt-8 border-t border-border pt-8">
              <h4 className="text-h4 text-foreground">
                {t("research.tempoguide.slicesTitle")}
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {TEMPOGUIDE_SLICES.map((slice) => (
                  <Card
                    as="li"
                    key={slice.key}
                    nested
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-2"
                  >
                    <span className="grow text-foreground-secondary">
                      {t(`research.tempoguide.slices.${slice.key}`)}
                      {slice.emphasis === "unchanged" && (
                        <span className="ml-2 font-mono text-mono-sm text-foreground-muted">
                          {t("research.tempoguide.sliceUnchanged")}
                        </span>
                      )}
                    </span>
                    {/* The before/after pair is one unit: it wraps to its own
                        line rather than letting the arrow and the two numbers
                        break apart from each other on a narrow screen. */}
                    <span className="flex shrink-0 items-baseline gap-3">
                      <span
                        className={cn(
                          "font-mono text-small text-foreground-muted",
                          slice.emphasis === "lift" && "line-through"
                        )}
                      >
                        {slice.baseline}
                      </span>
                      <span aria-hidden="true" className="text-foreground-muted">
                        →
                      </span>
                      <span
                        className={cn(
                          "font-mono text-h4",
                          slice.emphasis === "lift"
                            ? "text-secondary"
                            : "text-foreground-muted"
                        )}
                      >
                        {slice.value}
                      </span>
                    </span>
                  </Card>
                ))}
              </ul>
              <p className="mt-3 text-small text-foreground-muted">
                {t("research.tempoguide.sliceBaseline")}: GPT-4o-mini
              </p>
            </div>

            <div className="mt-8 border-l-2 border-secondary pl-6">
              <p className="measure text-foreground-secondary">
                {t("research.tempoguide.finding")}
              </p>
              <Detail summary={t("research.tempoguide.findingDetailLabel")} className="mt-6 border-t-0 pt-0">
                <p>{t("research.tempoguide.findingDetail")}</p>
              </Detail>
            </div>

            <p className="measure mt-8 text-small text-foreground-muted">
              {t("research.tempoguide.source")}
            </p>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
