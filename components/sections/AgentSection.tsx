import {
  AnimatedSection,
  Card,
  Claim,
  Detail,
  FigureCard,
  SectionHeader,
  StageList,
} from "@/components/ui";
import { ShieldCheckIcon } from "@/components/ui/icons";
import {
  AGENT_DIAGRAM,
  AGENT_GUARANTEES,
  HISTORICAL_STAGES,
  REALTIME_STAGES,
  SHARED_HEAD_STAGES,
  sectionOrdinal,
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function AgentSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);
  const stageTitle = (key: string) => t(`agent.stages.${key}.title`);
  const stageDescription = (key: string) => t(`agent.stages.${key}.description`);

  return (
    <section id="agent" className="section-padding border-b border-border">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("agent")}
            label={t("rail.agent")}
            title={t("agent.title")}
            deck={t("agent.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100} className="mb-12">
          <Claim
            claim={t("agent.claim")}
            evidence={[
              {
                label: t("agent.evidence.pastLabel"),
                text: t("agent.evidence.past"),
                accent: "primary",
              },
              {
                label: t("agent.evidence.presentLabel"),
                text: t("agent.evidence.present"),
                accent: "secondary",
              },
            ]}
          />
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <Card className="md:p-8">
            <h3 className="text-h4 text-foreground">{t("agent.sharedHeadTitle")}</h3>
            <p className="measure mt-2 text-small text-foreground-muted">
              {t("agent.sharedHeadNote")}
            </p>
            <div className="mt-6">
              <StageList
                stages={SHARED_HEAD_STAGES}
                titleFor={stageTitle}
                descriptionFor={stageDescription}
              />
            </div>
            <Detail summary={t("agent.sharedHeadDetailLabel")} className="mt-6">
              {SHARED_HEAD_STAGES.map((stage) => (
                <p key={stage.id}>
                  <span className="font-mono text-mono-sm text-primary">
                    {stage.id}
                  </span>{" "}
                  {t(`agent.stages.${stage.key}.detail`)}
                </p>
              ))}
            </Detail>
          </Card>
        </AnimatedSection>

        {/* The two lanes are shown side by side because their separation is
            the architectural claim — putting one after the other would
            suggest a sequence they deliberately do not have. */}
        <AnimatedSection delay={200} className="mt-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="md:p-8">
              <p className="font-mono text-mono-sm tracking-widest text-primary uppercase">
                {t("agent.historicalSubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("agent.historicalTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={HISTORICAL_STAGES}
                  titleFor={stageTitle}
                  descriptionFor={stageDescription}
                  tone="primary"
                />
              </div>
              <Detail summary={t("agent.historicalDetailLabel")} className="mt-6">
                <p>{t("agent.stages.profile.detail")}</p>
              </Detail>
            </Card>

            <Card className="md:p-8">
              <p className="font-mono text-mono-sm tracking-widest text-secondary uppercase">
                {t("agent.realtimeSubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("agent.realtimeTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={REALTIME_STAGES}
                  titleFor={stageTitle}
                  descriptionFor={stageDescription}
                  tone="secondary"
                />
              </div>
              <Detail summary={t("agent.realtimeDetailLabel")} className="mt-6">
                <p>{t("agent.stages.panelConfig.detail")}</p>
              </Detail>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={250} className="mt-6">
          <Card className="md:p-8">
            <h3 className="text-h4 text-foreground">{t("agent.responseTitle")}</h3>
            <p className="measure mt-3 text-foreground-secondary">
              {t("agent.responseDescription")}
            </p>
          </Card>
        </AnimatedSection>

        <AnimatedSection delay={300} className="mt-10">
          <h3 className="mb-6 text-h4 text-foreground">
            {t("agent.guaranteesTitle")}
          </h3>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AGENT_GUARANTEES.map((key) => (
              <Card as="li" key={key} nested>
                <ShieldCheckIcon className="h-5 w-5 text-secondary" />
                <h4 className="mt-3 text-body font-semibold text-foreground">
                  {t(`agent.guarantees.${key}.title`)}
                </h4>
                <p className="mt-2 text-small text-foreground-secondary">
                  {t(`agent.guarantees.${key}.description`)}
                </p>
              </Card>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={350} className="mt-10">
          {/* 2.77:1 — much flatter than the other two diagrams, so the shared
              640px floor would leave it only ~231px tall. 900px keeps it at
              roughly the same scale they get and scrolls instead. */}
          <FigureCard
            src={AGENT_DIAGRAM.src}
            alt={t("agent.diagramAlt")}
            width={AGENT_DIAGRAM.width}
            height={AGENT_DIAGRAM.height}
            caption={t("agent.diagramCaption")}
            minWidth={900}
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
