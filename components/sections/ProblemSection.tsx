import { AnimatedSection, Card, Claim, SectionHeader } from "@/components/ui";
import {
  AttributionIcon,
  LockIcon,
  ScaleIcon,
  VolumeIcon,
  type IconProps,
} from "@/components/ui/icons";
import { sectionOrdinal } from "@/constants";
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
          <SectionHeader
            ordinal={sectionOrdinal("problem")}
            label={t("rail.problem")}
            title={t("problem.title")}
            deck={t("problem.deck")}
          />
        </AnimatedSection>

        {/* The semantic-distance framing used to sit in a card three blocks
            down. It is the section's claim, so it leads. */}
        <AnimatedSection delay={100} className="mb-12">
          <Claim
            claim={t("problem.claim")}
            evidence={[
              {
                label: t("problem.evidence.askedLabel"),
                text: t("problem.evidence.asked"),
              },
              {
                label: t("problem.evidence.requiredLabel"),
                text: t("problem.evidence.required"),
              },
            ]}
          />
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROBLEMS.map(({ key, Icon }) => (
              <Card as="li" key={key} interactive>
                <Icon className="text-primary" />
                <h3 className="mt-4 text-h4 text-foreground">
                  {t(`problem.items.${key}.title`)}
                </h3>
                <p className="measure mt-2 text-small text-foreground-secondary">
                  {t(`problem.items.${key}.description`)}
                </p>
              </Card>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200} className="mt-6">
          <Card>
            <h3 className="text-h4 text-foreground">{t("problem.questionsTitle")}</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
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
