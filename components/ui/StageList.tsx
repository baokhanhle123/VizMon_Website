import { cn } from "@/utils";
import type { PipelineStage } from "@/types";

interface StageListProps {
  stages: readonly PipelineStage[];
  /** Resolves a stage key to its heading. */
  titleFor: (key: string) => string;
  /**
   * Resolves a stage key to its body copy. Omit for a `compact` lane, where the
   * sequence itself is the content and the reasoning lives in a `Detail`.
   */
  descriptionFor?: (key: string) => string;
  /** Tints the stage badges, distinguishing the two lanes at a glance. */
  tone?: "primary" | "secondary";
  /**
   * Titles only, tightly spaced. For a lane a reader should be able to take in
   * as a sequence rather than read — the support agent's nine stages are shown
   * this way, with their reasoning behind a disclosure.
   */
  compact?: boolean;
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
  compact = false,
  className,
}: StageListProps) {
  return (
    <ol className={cn("space-y-0", className)}>
      {stages.map((stage, index) => (
        <li
          key={stage.id}
          className={cn(
            "relative flex gap-4 last:pb-0",
            compact ? "pb-3" : "pb-6"
          )}
        >
          {/* Connector between consecutive badges. Decorative, and omitted on
              the last item so the lane does not trail off into nothing. */}
          {index < stages.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "absolute w-px bg-border",
                compact
                  ? "top-8 left-[1.0625rem] h-[calc(100%-1.25rem)]"
                  : "top-9 left-[1.0625rem] h-[calc(100%-1.5rem)]"
              )}
            />
          )}

          <span
            aria-hidden="true"
            className={cn(
              "relative z-10 flex h-[2.125rem] w-[2.125rem] shrink-0 items-center justify-center rounded-full",
              "border font-mono text-mono-xs font-medium",
              tone === "primary"
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-secondary/40 bg-secondary/10 text-secondary"
            )}
          >
            {stage.id}
          </span>

          <div className={cn("min-w-0", compact ? "pt-1.5" : "pt-1")}>
            <h4 className="text-body font-semibold text-foreground">
              {/* The badge is aria-hidden, so the id is repeated here for
                  assistive tech — otherwise "H1" exists only as decoration. */}
              <span className="sr-only">{stage.id}. </span>
              {titleFor(stage.key)}
            </h4>
            {!compact && descriptionFor && (
              <p className="measure mt-1 text-small text-foreground-secondary">
                {descriptionFor(stage.key)}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
