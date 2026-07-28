import { cn } from "@/utils";
import type { BenchmarkRow } from "@/types";

interface MetricTableProps {
  columns: readonly (keyof BenchmarkRow)[];
  headers: Record<string, string>;
  rows: readonly BenchmarkRow[];
  /** Rendered visibly beneath the table as its `<caption>`. */
  caption: string;
  /** Short name for the scroll region. Kept distinct from `caption` so the
   *  table's description is not announced twice on focus. */
  label: string;
  oursLabel: string;
  baselineLabel: string;
  className?: string;
}

/**
 * The benchmark comparison table.
 *
 * A ten-column numeric table cannot responsively collapse into cards without
 * destroying the comparison it exists to support, so instead it scrolls
 * inside its own container. `tabIndex={0}` on the scroller is deliberate:
 * a keyboard user otherwise has no way to reach content that is only
 * reachable by horizontal scrolling.
 */
export default function MetricTable({
  columns,
  headers,
  rows,
  caption,
  label,
  oursLabel,
  baselineLabel,
  className,
}: MetricTableProps) {
  return (
    <div
      className={cn(
        "overflow-x-auto rounded-card border border-border bg-surface",
        className
      )}
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      <table className="w-full border-collapse text-left">
        {/* Visible and bottom-placed, so the description exists exactly once:
            as the table's own caption. Rendering it again as a sibling
            paragraph would make a screen reader read it twice. */}
        <caption className="caption-bottom px-4 py-4 text-left text-small text-foreground-muted">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-border">
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "px-4 py-4 text-small font-semibold whitespace-nowrap text-foreground-secondary",
                  index > 0 && "text-right"
                )}
              >
                {headers[column]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.system}
              className={cn(
                "border-b border-border/60 last:border-b-0",
                row.isOurs && "bg-primary/10"
              )}
            >
              {columns.map((column, index) => (
                <td
                  key={column}
                  className={cn(
                    "px-4 py-3 whitespace-nowrap",
                    index === 0
                      ? "font-medium text-foreground"
                      : "text-right font-mono text-mono-sm text-foreground-secondary",
                    row.isOurs && "text-foreground"
                  )}
                >
                  {index === 0 ? (
                    <span className="flex items-center gap-2">
                      {row[column]}
                      {row.isOurs && (
                        <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-background">
                          {oursLabel}
                        </span>
                      )}
                      {row.isBaseline && (
                        <span className="rounded-full border border-border bg-surface-alt px-2 py-0.5 font-mono text-[0.6875rem] text-foreground-muted">
                          {baselineLabel}
                        </span>
                      )}
                    </span>
                  ) : (
                    row[column]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
