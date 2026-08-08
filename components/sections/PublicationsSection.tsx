import { AnimatedSection, PublicationCard, SectionHeader } from "@/components/ui";
import { PUBLICATIONS, sectionOrdinal } from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function PublicationsSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section id="publications" className="section-padding border-b border-border">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("publications")}
            label={t("rail.publications")}
            title={t("publications.title")}
            deck={t("publications.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PUBLICATIONS.map((publication) => (
              <PublicationCard
                key={publication.key}
                publication={publication}
                title={t(`publications.items.${publication.key}.title`)}
                note={t(`publications.items.${publication.key}.note`)}
                typeLabel={t(`publications.typeLabels.${publication.type}`)}
              />
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="measure mt-6 text-small text-foreground-muted">
            {t("publications.pendingNote")}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
