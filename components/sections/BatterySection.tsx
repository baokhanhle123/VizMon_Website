import {
  AnimatedSection,
  BrowserFrame,
  Card,
  Claim,
  SectionHeader,
  TechChip,
} from "@/components/ui";
import { HISTORICAL_CASES, REALTIME_CASES, sectionOrdinal } from "@/constants";
import { cn, translate } from "@/utils";
import type { BatteryCase } from "@/types";
import type { Language } from "@/types/i18n";

/** The two groups, in the order the thesis table presents them. */
const GROUPS = [
  { key: "historical", cases: HISTORICAL_CASES },
  { key: "realtime", cases: REALTIME_CASES },
] as const;

export default function BatterySection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  const questionFor = (c: BatteryCase) => t(`demo.cases.${c.key}.question`);

  /**
   * `translate` has no interpolation by design, so the alt sentence keeps its
   * shape in the dictionary and the data is substituted here. Alt text has to
   * name the question, otherwise nine screenshots of the same application are
   * nine identical descriptions.
   */
  const altFor = (c: BatteryCase) =>
    t("demo.screenAlt")
      .replace("{question}", questionFor(c))
      .replace("{chart}", c.chart)
      .replace("{verdict}", c.verdict);

  return (
    <section id="demo" className="section-padding border-b border-border">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("demo")}
            label={t("rail.demo")}
            title={t("demo.title")}
            deck={t("demo.deck")}
          />
        </AnimatedSection>

        {/* TC2 and TC8 are the pair the section exists for, so the claim names
            them rather than leaving a reader to notice the coincidence. */}
        <AnimatedSection delay={50} className="mb-12">
          <Claim claim={t("demo.claim")} />
        </AnimatedSection>

        {GROUPS.map((group, groupIndex) => {
          const isRealtime = group.key === "realtime";

          return (
            <AnimatedSection
              key={group.key}
              delay={100 + groupIndex * 100}
              className={groupIndex > 0 ? "mt-14" : undefined}
            >
              <h3 className="text-h4 text-foreground">
                {t(`demo.${group.key}Title`)}
              </h3>
              <p
                className={cn(
                  "mt-1 font-mono text-mono-sm",
                  isRealtime ? "text-secondary" : "text-primary"
                )}
              >
                {t(`demo.${group.key}Subtitle`)}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {group.cases.map((c) => (
                  <Card as="li" key={c.id} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-[2.125rem] w-[2.125rem] shrink-0 items-center justify-center",
                          "rounded-full border font-mono text-[0.6875rem] font-medium",
                          isRealtime
                            ? "border-secondary/40 bg-secondary/10 text-secondary"
                            : "border-primary/40 bg-primary/10 text-primary"
                        )}
                      >
                        {c.id.replace("TC", "")}
                      </span>
                      <code
                        className={cn(
                          "font-mono text-mono-sm",
                          isRealtime ? "text-secondary" : "text-primary"
                        )}
                      >
                        {c.verdict}
                      </code>
                    </div>

                    {/* The question is the content of this card — everything
                        else is metadata about how it was answered. */}
                    <blockquote className="mt-4 text-body text-foreground">
                      <span className="sr-only">{c.id}. </span>
                      &ldquo;{questionFor(c)}&rdquo;
                    </blockquote>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.route.map((step) => (
                        <li key={step}>
                          <TechChip>{step}</TechChip>
                        </li>
                      ))}
                      <li>
                        <TechChip>{c.chart}</TechChip>
                      </li>
                    </ul>

                    <BrowserFrame
                      src={c.src}
                      alt={altFor(c)}
                      width={c.width}
                      height={c.height}
                      sizes="(max-width: 1024px) 100vw, 550px"
                      className="mt-6"
                    />
                  </Card>
                ))}
              </ul>
            </AnimatedSection>
          );
        })}

        <AnimatedSection delay={300} className="mt-10">
          <p className="measure border-l-2 border-border pl-5 text-small text-foreground-secondary">
            {t("demo.scopeNote")}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
