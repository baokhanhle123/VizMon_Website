import { AnimatedSection, Card, PersonCard, SectionHeader } from "@/components/ui";
import {
  AFFILIATIONS,
  GRANT,
  RESEARCH_TEAM,
  SUPERVISORS,
  sectionOrdinal,
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function TeamSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section
      id="team"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("team")}
            label={t("rail.team")}
            title={t("team.title")}
            deck={t("team.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 text-h4 text-foreground">
                {t("team.researchTitle")}
              </h3>
              <ul className="space-y-3">
                {RESEARCH_TEAM.map((person) => (
                  <PersonCard key={person.key} name={person.name} />
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-h4 text-foreground">
                {t("team.supervisorTitle")}
              </h3>
              <ul className="space-y-3">
                {SUPERVISORS.map((person) => (
                  <PersonCard key={person.key} name={person.name} />
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200} className="mt-10">
          <Card className="md:p-8">
            <h3 className="text-h4 text-foreground">{t("team.affiliationTitle")}</h3>
            <ul className="mt-4 space-y-2">
              {AFFILIATIONS.map((key) => (
                <li key={key} className="text-foreground-secondary">
                  {t(`team.affiliations.${key}`)}
                </li>
              ))}
            </ul>

            {/* Reproduced verbatim: funding acknowledgements are contractual
                and the grant number has to appear exactly as awarded. */}
            <div className="mt-6 border-t border-border pt-6">
              <p className="font-mono text-mono-sm text-foreground-muted">
                {t("team.grantLabel")}
              </p>
              <p className="measure mt-2 text-small text-foreground-secondary">
                {t("team.grantPrefix")} {GRANT}.
              </p>
            </div>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
