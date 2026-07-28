import { cn } from "@/utils";

interface CardProps {
  children: React.ReactNode;
  /** Elevates to the nested surface, for a card sitting inside another card. */
  nested?: boolean;
  /** Adds a hover lift. Only for cards that are themselves interactive. */
  interactive?: boolean;
  className?: string;
  as?: "div" | "li" | "article";
}

/**
 * The standard surface on the dark page.
 *
 * Every panel on this site is one of two elevations — `bg-surface` on the page
 * background, `bg-surface-alt` when nested inside another card. Keeping that
 * in one component is what stops the elevations drifting apart section by
 * section, since on a dark palette a mismatch of even a few percent reads as
 * a mistake.
 */
export default function Card({
  children,
  nested = false,
  interactive = false,
  className,
  as: Component = "div",
}: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-card border p-6",
        nested
          ? "border-border bg-surface-alt"
          : "border-border bg-surface shadow-card",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card-hover",
        className
      )}
    >
      {children}
    </Component>
  );
}
