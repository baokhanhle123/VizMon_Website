import { ChevronRightIcon } from "@/components/ui/icons";
import { cn } from "@/utils";

interface DetailProps {
  /** What opening this reveals, e.g. "Why the lanes stay separate". */
  summary: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * The third reading altitude: reasoning available on demand.
 *
 * A native `<details>`, which is the whole point — it is a Server Component
 * with no state and no client bundle, it works with JavaScript disabled (the
 * no-JS test in `e2e/template.spec.ts` covers the page it sits on), its content
 * stays in the DOM for crawlers and for Ctrl+F, and `<summary>` is focusable
 * and toggleable from the keyboard without any of that being implemented here.
 *
 * What goes inside: the reasoning behind a decision that the section states in
 * one line. What does not: anything a reader needs in order to follow the
 * argument. If the section stops making sense with every `Detail` closed, the
 * wrong text is inside one.
 */
export default function Detail({ summary, children, className }: DetailProps) {
  return (
    <details className={cn("group border-t border-border pt-4", className)}>
      <summary
        className={cn(
          "flex cursor-pointer items-center gap-2 text-small font-medium text-foreground-secondary",
          "transition-colors hover:text-foreground",
          // Both are needed to replace the native marker with our own: the
          // standard property covers Firefox, the pseudo-element covers WebKit.
          "list-none [&::-webkit-details-marker]:hidden"
        )}
      >
        <ChevronRightIcon
          className="h-4 w-4 text-primary transition-transform duration-200 group-open:rotate-90"
        />
        {summary}
      </summary>

      <div className="measure mt-4 space-y-4 text-small text-foreground-secondary">
        {children}
      </div>
    </details>
  );
}
