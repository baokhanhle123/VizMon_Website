import { cn } from "@/utils";
import type { SignalTone } from "@/types";

interface StatCardProps {
  /** Pre-formatted measurement, including any unit or comparator. */
  value: string;
  /** Caption explaining what the number measures. */
  label: string;
  /**
   * Signal colouring. Defaults to `neutral` so colour stays meaningful —
   * a page where every number is green says nothing.
   */
  tone?: SignalTone;
  /** Renders without the card surface, for use inside an existing card. */
  bare?: boolean;
  /** `sm` for a supporting row of figures; `md` when the number is the point. */
  size?: "sm" | "md";
  className?: string;
}

const TONE_CLASS: Record<SignalTone, string> = {
  ok: "text-signal-ok",
  warn: "text-signal-warn",
  crit: "text-signal-crit",
  neutral: "text-primary",
};

/**
 * A headline measurement: big mono number over a caption.
 *
 * The value is monospaced because these are console figures — aligned digits
 * let a reader compare rows down a column without re-reading each one.
 */
export default function StatCard({
  value,
  label,
  tone = "neutral",
  bare = false,
  size = "md",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        !bare &&
          "rounded-card border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong",
        className
      )}
    >
      <p
        className={cn(
          "font-mono leading-none font-bold tracking-tight",
          size === "sm" ? "text-3xl" : "text-4xl",
          TONE_CLASS[tone]
        )}
      >
        {value}
      </p>
      <p className="measure mt-3 text-small text-foreground-secondary">{label}</p>
    </div>
  );
}
