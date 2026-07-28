import { cn } from "@/utils";
import type { PipelineStage } from "@/types";

interface StageListProps {
  stages: readonly PipelineStage[];
  /** Resolves a stage key to its heading and body copy. */
  titleFor: (key: string) => string;
  descriptionFor: (key: string) => string;
  /** Tints the stage badges, distinguishing the two lanes at a glance. */
  tone?: "primary" | "secondary";
  className?: string;
}

/**
 * An ordered pipeline lane.
 *
 * Stage ids (`H1`, `R3`, …) are the paper's own labels, kept so a reader can
 * move between this page and the figure without re-deriving the mapping.
 * Rendered as an `<ol>` because the order is the content — these stages are
 * a sequence, not a set.
 */
export default function StageList({
  stages,
  titleFor,
  descriptionFor,
  tone = "primary",
  className,
}: StageListProps) {
  return (
    <ol className={cn("space-y-0", className)}>
      {stages.map((stage, index) => (
        <li key={stage.id} className="relative flex gap-4 pb-6 last:pb-0">
          {/* Connector between consecutive badges. Decorative, and omitted on
              the last item so the lane does not trail off into nothing. */}
          {index < stages.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-9 left-[1.0625rem] h-[calc(100%-1.5rem)] w-px bg-border"
            />
          )}

          <span
            aria-hidden="true"
            className={cn(
              "relative z-10 flex h-[2.125rem] w-[2.125rem] shrink-0 items-center justify-center rounded-full",
              "border font-mono text-[0.6875rem] font-medium",
              tone === "primary"
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-secondary/40 bg-secondary/10 text-secondary"
            )}
          >
            {stage.id}
          </span>

          <div className="min-w-0 pt-1">
            <h4 className="text-body font-semibold text-foreground">
              {/* The badge is aria-hidden, so the id is repeated here for
                  assistive tech — otherwise "H1" exists only as decoration. */}
              <span className="sr-only">{stage.id}. </span>
              {titleFor(stage.key)}
            </h4>
            <p className="mt-1 text-small text-foreground-secondary">
              {descriptionFor(stage.key)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
