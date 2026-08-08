import {
  AnimatedSection,
  Card,
  Claim,
  Detail,
  FigureCard,
  SectionHeader,
  StageList,
  TechChip,
} from "@/components/ui";
import { ShieldCheckIcon } from "@/components/ui/icons";
import {
  RAG_COMMITMENTS,
  RAG_DIAGRAM,
  RAG_INGEST_STAGES,
  RAG_QUERY_STAGES,
  RAG_SSE_EVENTS,
  RAG_STACK,
  sectionOrdinal,
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";
import type { PipelineStage } from "@/types";

export default function RagSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);
  const stageTitle = (key: string) => t(`rag.stages.${key}.title`);

  /**
   * The reasoning for a whole lane, in one disclosure.
   *
   * This section documents a second, supporting agent, and at nine expanded
   * stage descriptions it was the longest on the page — longer than the hero,
   * the problem and the architecture combined, for work that appears in neither
   * SoMeT paper. The stages are shown as a sequence, which is what a reader
   * needs from them, and the reasoning is here for anyone who wants it.
   */
  const laneDetail = (stages: readonly PipelineStage[]) => (
    <Detail summary={t("common.stages")} className="mt-6">
      {stages.map((stage) => (
        <p key={stage.id}>
          <span className="font-semibold text-foreground">
            {stageTitle(stage.key)}.
          </span>{" "}
          {t(`rag.stages.${stage.key}.detail`)}
        </p>
      ))}
    </Detail>
  );

  return (
    <section
      id="support"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("support")}
            label={t("rail.support")}
            title={t("rag.title")}
            deck={t("rag.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100} className="mb-12">
          <Claim
            claim={t("rag.claim")}
            evidence={[
              {
                label: t("rag.evidence.groundedLabel"),
                text: t("rag.evidence.grounded"),
                accent: "secondary",
              },
              {
                label: t("rag.evidence.citedLabel"),
                text: t("rag.evidence.cited"),
                accent: "secondary",
              },
            ]}
          />
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <h3 className="mb-6 text-h4 text-foreground">
            {t("rag.commitmentsTitle")}
          </h3>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RAG_COMMITMENTS.map((key) => (
              <Card as="li" key={key}>
                <ShieldCheckIcon className="h-5 w-5 text-secondary" />
                <h4 className="mt-3 text-body font-semibold text-foreground">
                  {t(`rag.commitments.${key}.title`)}
                </h4>
                <p className="mt-2 text-small text-foreground-secondary">
                  {t(`rag.commitments.${key}.description`)}
                </p>
              </Card>
            ))}
          </ul>
        </AnimatedSection>

        {/* Side by side because the split is the architectural claim: the two
            paths differ in cost and cadence, not in sequence. Ingestion is
            batched and runs once; the query path is on an operator's wait. */}
        <AnimatedSection delay={200} className="mt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="md:p-8">
              <p className="font-mono text-mono-sm tracking-widest text-primary uppercase">
                {t("rag.ingestSubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("rag.ingestTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={RAG_INGEST_STAGES}
                  titleFor={stageTitle}
                  tone="primary"
                  compact
                />
              </div>
              {laneDetail(RAG_INGEST_STAGES)}
            </Card>

            <Card className="md:p-8">
              <p className="font-mono text-mono-sm tracking-widest text-secondary uppercase">
                {t("rag.querySubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("rag.queryTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={RAG_QUERY_STAGES}
                  titleFor={stageTitle}
                  tone="secondary"
                  compact
                />
              </div>
              {laneDetail(RAG_QUERY_STAGES)}
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={250} className="mt-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="md:p-8">
              <h3 className="text-h4 text-foreground">
                {t("rag.protocolTitle")}
              </h3>
              <p className="measure mt-3 text-small text-foreground-secondary">
                {t("rag.protocolDescription")}
              </p>
              {/* An <ol> because the sequence is the contract — these four
                  events compose into a grammar, not a menu. */}
              <ol className="mt-6 space-y-4">
                {RAG_SSE_EVENTS.map((sse) => (
                  <li
                    key={sse.key}
                    className="border-l-2 border-border pl-4 first:border-secondary"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <code className="font-mono text-mono-sm text-secondary">
                        {sse.event}
                      </code>
                      <span className="text-small text-foreground-muted">
                        {t(`rag.events.${sse.key}.order`)}
                      </span>
                    </div>
                    <p className="mt-1 text-small text-foreground-secondary">
                      {t(`rag.events.${sse.key}.description`)}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="md:p-8">
              <h3 className="text-h4 text-foreground">
                {t("rag.startupTitle")}
              </h3>
              <p className="measure mt-3 text-small text-foreground-secondary">
                {t("rag.startupDescription")}
              </p>
              <Detail summary={t("common.why")} className="mt-6">
                <p>{t("rag.startupDetail")}</p>
              </Detail>

              <h4 className="mt-8 font-mono text-mono-sm tracking-widest text-foreground-muted uppercase">
                {t("rag.stackLabel")}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {RAG_STACK.map((tech) => (
                  <li key={tech}>
                    <TechChip>{tech}</TechChip>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={300} className="mt-10">
          <FigureCard
            src={RAG_DIAGRAM.src}
            alt={t("rag.diagramAlt")}
            width={RAG_DIAGRAM.width}
            height={RAG_DIAGRAM.height}
            caption={t("rag.diagramCaption")}
          />
        </AnimatedSection>

        {/* This section documents thesis work rather than either conference
            paper, so it says so — a reader tracing a claim needs to know
            which document to open. */}
        <AnimatedSection delay={350} className="mt-6">
          <p className="measure text-small text-foreground-muted">
            {t("rag.sourceNote")}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
