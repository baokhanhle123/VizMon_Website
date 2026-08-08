import { cn } from "@/utils";

export interface ClaimEvidence {
  /** Short mono label, e.g. `"past"`, `"measured"`. The condition or source. */
  label: string;
  /** One line. If it does not fit on one line, it is not evidence — it is body copy. */
  text: string;
  accent?: "primary" | "secondary";
}

interface ClaimProps {
  /** The section's argument in a single sentence. */
  claim: string;
  /** Optional supporting lines, each a label and one line of text. */
  evidence?: readonly ClaimEvidence[];
  className?: string;
}

/**
 * A section's argument, stated once, in one sentence.
 *
 * This is the page's skim layer and the reason it became readable: reading only
 * the `Claim` blocks from top to bottom gives the whole argument in about
 * ninety seconds, without expanding anything. Everything else in a section is
 * evidence for the claim above it or detail beneath it.
 *
 * Deliberately not a `Card`. The page had one visual register — a bordered
 * panel on a dark surface — repeated twelve times, so nothing could be more
 * important than anything else. A claim is set on the page itself against a
 * single accent rule, which makes it the one element that is not in a box.
 */
export default function Claim({ claim, evidence, className }: ClaimProps) {
  return (
    <div className={cn("border-l-2 border-primary py-1 pl-6 md:pl-8", className)}>
      <p className="measure font-serif text-claim text-balance text-foreground">
        {claim}
      </p>

      {evidence && evidence.length > 0 && (
        // A definition list: each row is genuinely a term and what it resolves
        // to, which is also why the label column is allowed to be this terse.
        <dl className="mt-6 space-y-3">
          {evidence.map((item) => (
            <div key={item.label} className="flex flex-col gap-x-5 gap-y-1 sm:flex-row">
              <dt
                className={cn(
                  "shrink-0 font-mono text-mono-sm sm:w-28 sm:text-right",
                  item.accent === "secondary" ? "text-secondary" : "text-primary"
                )}
              >
                {item.label}
              </dt>
              <dd className="measure text-small text-foreground-secondary">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
