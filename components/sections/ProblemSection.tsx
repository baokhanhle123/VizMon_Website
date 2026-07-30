import { AnimatedSection, Card, SectionTitle } from "@/components/ui";
import {
  AttributionIcon,
  LockIcon,
  ScaleIcon,
  VolumeIcon,
  type IconProps,
} from "@/components/ui/icons";
import { translate, translateList } from "@/utils";
import type { Language } from "@/types/i18n";

/** Ordering matches the narrative: misallocation is the symptom, the rest explain it. */
const PROBLEMS: readonly {
  key: string;
  Icon: (props: IconProps) => React.JSX.Element;
}[] = [
  { key: "misallocation", Icon: ScaleIcon },
  { key: "jobLevel", Icon: AttributionIcon },
  { key: "dataVolume", Icon: VolumeIcon },
  { key: "expertise", Icon: LockIcon },
];

export default function ProblemSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section id="problem" className="section-padding border-b border-border">
      <div className="section-container">
        <AnimatedSection>
          <SectionTitle title={t("problem.title")} subtitle={t("problem.subtitle")} />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROBLEMS.map(({ key, Icon }) => (
              <Card as="li" key={key} interactive>
                <Icon className="text-primary" />
                <h3 className="mt-4 text-h4 text-foreground">
                  {t(`problem.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-foreground-secondary">
                  {t(`problem.items.${key}.description`)}
                </p>
              </Card>
            ))}
          </ul>
        </AnimatedSection>

        {/* The framing that motivates everything downstream: the gap between
            the question a person has and the work currently required to
            answer it. */}
        <AnimatedSection delay={200} className="mt-6">
          <Card className="md:p-8">
            <h3 className="text-h4 text-foreground">{t("problem.distance.title")}</h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border-l-2 border-primary pl-5">
                <p className="font-mono text-mono-sm text-primary">
                  {t("problem.distance.askLabel")}
                </p>
                <p className="mt-2 text-lg text-foreground">
                  {t("problem.distance.ask")}
                </p>
              </div>
              <div className="border-l-2 border-border-strong pl-5">
                <p className="font-mono text-mono-sm text-foreground-muted">
                  {t("problem.distance.needLabel")}
                </p>
                <p className="mt-2 text-foreground-secondary">
                  {t("problem.distance.need")}
                </p>
              </div>
            </div>
            <p className="mt-6 border-t border-border pt-6 text-foreground-secondary">
              {t("problem.distance.conclusion")}
            </p>
          </Card>
        </AnimatedSection>

        <AnimatedSection delay={300} className="mt-6">
          <Card>
            <h3 className="text-h4 text-foreground">{t("problem.questionsTitle")}</h3>
            <ul className="mt-4 space-y-3">
              {translateList(language, "problem.questions").map((question) => (
                <li
                  key={question}
                  className="rounded-lg border border-border bg-surface-alt px-4 py-3 font-mono text-mono-sm text-foreground-secondary"
                >
                  {question}
                </li>
              ))}
            </ul>
            {/* These three are a teaser, and one of them ("which user caused
                the spike") is not in the demonstrated battery. Link rather
                than imply, so the claim stays exactly as large as the
                evidence: nine of these were actually run. */}
            <p className="mt-4 text-small text-foreground-secondary">
              <a
                href="#demo"
                className="text-primary underline underline-offset-4 transition-colors hover:text-primary-light"
              >
                {t("problem.questionsLink")}
              </a>
            </p>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
