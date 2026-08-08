import {
  AnimatedSection,
  Card,
  Claim,
  Detail,
  FigureCard,
  SectionHeader,
  TechChip,
} from "@/components/ui";
import {
  ExchangeIcon,
  LayersIcon,
  ServerIcon,
  type IconProps,
} from "@/components/ui/icons";
import {
  ARCHITECTURE_DIAGRAM,
  ARCHITECTURE_LAYERS,
  sectionOrdinal,
} from "@/constants";
import { translate } from "@/utils";
import type { Language } from "@/types/i18n";

const LAYER_ICONS: Record<string, (props: IconProps) => React.JSX.Element> = {
  compute: ServerIcon,
  middleware: ExchangeIcon,
  application: LayersIcon,
};

export default function ArchitectureSection({ language }: { language: Language }) {
  const t = (key: string) => translate(language, key);

  return (
    <section
      id="architecture"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("architecture")}
            label={t("rail.architecture")}
            title={t("architecture.title")}
            deck={t("architecture.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100} className="mb-12">
          <Claim
            claim={t("architecture.claim")}
            evidence={[
              {
                label: t("architecture.evidence.measuredLabel"),
                text: t("architecture.evidence.measured"),
              },
            ]}
          />
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const Icon = LAYER_ICONS[layer.key];
              return (
                <Card as="li" key={layer.key} className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <Icon className="text-primary" />
                    <span className="font-mono text-mono-sm text-foreground-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-h4 text-foreground">
                    {t(`architecture.layers.${layer.key}.title`)}
                  </h3>
                  <p className="mt-3 grow text-small text-foreground-secondary">
                    {t(`architecture.layers.${layer.key}.description`)}
                  </p>

                  <Detail summary={t("common.why")} className="mt-6">
                    <p>{t(`architecture.layers.${layer.key}.detail`)}</p>
                  </Detail>

                  <div className="mt-6 border-t border-border pt-4">
                    <p className="sr-only">{t("architecture.stackLabel")}</p>
                    <ul className="flex flex-wrap gap-2">
                      {layer.stack.map((tech) => (
                        <li key={tech}>
                          <TechChip>{tech}</TechChip>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              );
            })}
          </ol>
        </AnimatedSection>

        <AnimatedSection delay={200} className="mt-10">
          <FigureCard
            src={ARCHITECTURE_DIAGRAM.src}
            alt={t("architecture.diagramAlt")}
            width={ARCHITECTURE_DIAGRAM.width}
            height={ARCHITECTURE_DIAGRAM.height}
            caption={t("architecture.diagramCaption")}
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
