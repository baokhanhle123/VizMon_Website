import {
  AnimatedSection,
  Card,
  FigureCard,
  MetricTable,
  SectionTitle,
} from "@/components/ui";
import {
  OVERHEAD_DRIVERS,
  OVERHEAD_FIGURE,
  VISEVAL_COLUMNS,
  VISEVAL_ROWS,
} from "@/constants";
import { translate } from "@/utils";
import type { BenchmarkRow } from "@/types";
import type { Language } from "@/types/i18n";

export default function ResultsSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  const headers = Object.fromEntries(
    VISEVAL_COLUMNS.map((column) => [column, t(`results.columns.${column}`)])
  );

  return (
    <section id="results" className="section-padding border-b border-border">
      <div className="section-container">
        <AnimatedSection>
          <SectionTitle title={t("results.title")} subtitle={t("results.subtitle")} />
        </AnimatedSection>

        {/* Study 1 — is the substrate cheap enough to run everywhere? */}
        <AnimatedSection delay={100}>
          <h3 className="text-h3 text-foreground">{t("results.overheadTitle")}</h3>
          <p className="mt-3 max-w-3xl text-foreground-secondary">
            {t("results.overheadSubtitle")}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {OVERHEAD_DRIVERS.map((driver) => (
              <Card as="li" key={driver.key}>
                <p className="font-mono text-mono-sm text-foreground-muted">
                  {driver.id}
                </p>
                <h4 className="mt-2 text-body font-semibold text-foreground">
                  {t(`results.overheadDrivers.${driver.key}.title`)}
                </h4>
                <p className="mt-3 font-mono text-lg text-primary">{driver.value}</p>
                <p className="mt-3 text-small text-foreground-secondary">
                  {t(`results.overheadDrivers.${driver.key}.description`)}
                </p>
              </Card>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200} className="mt-10">
          <FigureCard
            src={OVERHEAD_FIGURE.src}
            alt={t("results.overheadCaption")}
            width={OVERHEAD_FIGURE.width}
            height={OVERHEAD_FIGURE.height}
            caption={t("results.overheadCaption")}
          />
        </AnimatedSection>

        {/* Study 2 — is the chart-generation core competitive? */}
        <AnimatedSection delay={100} className="mt-20">
          <h3 className="text-h3 text-foreground">{t("results.benchmarkTitle")}</h3>
          <p className="mt-3 max-w-3xl text-foreground-secondary">
            {t("results.benchmarkSubtitle")}
          </p>

          <MetricTable
            className="mt-8"
            columns={VISEVAL_COLUMNS as readonly (keyof BenchmarkRow)[]}
            headers={headers}
            rows={VISEVAL_ROWS}
            caption={t("results.tableCaption")}
            label={t("results.tableLabel")}
            oursLabel={t("results.oursLabel")}
            baselineLabel={t("results.baselineLabel")}
          />
        </AnimatedSection>

        {/* States the cost as well as the win. A results section that only
            reports the favourable columns is not a results section. */}
        <AnimatedSection delay={200} className="mt-8">
          <Card className="border-l-4 border-l-primary md:p-8">
            <p className="text-foreground-secondary">{t("results.takeaway")}</p>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
