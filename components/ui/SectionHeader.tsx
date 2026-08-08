import { cn } from "@/utils";

interface SectionHeaderProps {
  /** Ordinal shown in the eyebrow, e.g. `"04"`. From `sectionOrdinal()`. */
  ordinal: string;
  /** Short section name for the eyebrow, e.g. `"Agent"`. */
  label: string;
  /** The section's title. Set in the serif — this is display type. */
  title: string;
  /**
   * One or two sentences framing the section. Capped at ~30 words by the copy
   * rules: anything longer belongs in the section body or behind a `Detail`.
   */
  deck?: string;
  className?: string;
}

/**
 * The heading block every section opens with.
 *
 * Replaces the template's centred `SectionTitle`, which had three problems this
 * one fixes. It centred its subtitle at a 600px cap, so an 83-word deck became
 * thirteen lines of centred ragged text — the single most wall-like element on
 * the page. It carried a `+` badge and three dots that decorated rather than
 * informed. And it gave a reader no sense of position in a twelve-section page.
 *
 * Left-aligned, and the eyebrow is real structure rather than ornament: the
 * ordinal is the section's index in `RAIL_SECTIONS`, so it agrees with the rail
 * by construction and tells a reader how far through the argument they are.
 */
export default function SectionHeader({
  ordinal,
  label,
  title,
  deck,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", className)}>
      <p className="flex items-center gap-3 font-mono text-mono-sm tracking-widest text-foreground-muted uppercase">
        <span className="text-primary">{ordinal}</span>
        {/* Decorative: the rule is a separator between two pieces of the same
            label, not content of its own. */}
        <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
        {label}
      </p>

      <h2 className="mt-5 font-serif text-h1 tracking-tight text-balance text-foreground">
        {title}
      </h2>

      {deck && (
        <p className="measure mt-5 text-foreground-secondary">{deck}</p>
      )}
    </div>
  );
}
