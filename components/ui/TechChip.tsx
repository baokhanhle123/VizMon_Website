import { cn } from "@/utils";

interface TechChipProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A technology name.
 *
 * Monospaced and untranslated: these are proper nouns from the stack
 * (`gRPC`, `etcd`, `TimescaleDB`), and rendering them in the body face makes
 * them read as prose rather than as identifiers.
 */
export default function TechChip({ children, className }: TechChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface-alt",
        "px-3 py-1 font-mono text-mono-sm text-foreground-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}
