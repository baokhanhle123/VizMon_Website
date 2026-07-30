import {
  AnimatedSection,
  Card,
  FigureCard,
  SectionTitle,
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
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

export default function RagSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);
  const stageTitle = (key: string) => t(`rag.stages.${key}.title`);
  const stageDescription = (key: string) => t(`rag.stages.${key}.description`);

  return (
    <section
      id="support"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionTitle title={t("rag.title")} subtitle={t("rag.subtitle")} />
        </AnimatedSection>

        <AnimatedSection delay={100}>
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
              <p className="font-mono text-mono-sm text-primary">
                {t("rag.ingestSubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("rag.ingestTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={RAG_INGEST_STAGES}
                  titleFor={stageTitle}
                  descriptionFor={stageDescription}
                  tone="primary"
                />
              </div>
            </Card>

            <Card className="md:p-8">
              <p className="font-mono text-mono-sm text-secondary">
                {t("rag.querySubtitle")}
              </p>
              <h3 className="mt-2 text-h4 text-foreground">
                {t("rag.queryTitle")}
              </h3>
              <div className="mt-6">
                <StageList
                  stages={RAG_QUERY_STAGES}
                  titleFor={stageTitle}
                  descriptionFor={stageDescription}
                  tone="secondary"
                />
              </div>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={250} className="mt-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="md:p-8">
              <h3 className="text-h4 text-foreground">
                {t("rag.protocolTitle")}
              </h3>
              <p className="mt-3 text-foreground-secondary">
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
              <p className="mt-3 text-foreground-secondary">
                {t("rag.startupDescription")}
              </p>
              <h4 className="mt-8 font-mono text-mono-sm text-foreground-muted">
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
            alt={t("rag.diagramCaption")}
            width={RAG_DIAGRAM.width}
            height={RAG_DIAGRAM.height}
            caption={t("rag.diagramCaption")}
          />
        </AnimatedSection>

        {/* This section documents thesis work rather than either conference
            paper, so it says so — a reader tracing a claim needs to know
            which document to open. */}
        <AnimatedSection delay={350} className="mt-6">
          <p className="text-small text-foreground-muted">
            {t("rag.sourceNote")}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
