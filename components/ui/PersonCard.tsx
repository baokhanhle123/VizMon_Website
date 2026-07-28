import { cn } from "@/utils";

interface PersonCardProps {
  name: string;
  /** Role or contribution line. */
  role?: string;
  className?: string;
}

/**
 * Derives a monogram from a display name.
 *
 * Takes the first letter of the first and last word, skipping honorifics —
 * "Assoc. Prof. Dr. Thoai Nam" should read "TN", not "AN". Uses
 * `Intl.Segmenter`-free logic deliberately: these are Latin-script names and
 * `[...str]` already handles the combining marks in "Nguyễn" correctly.
 */
function monogram(name: string): string {
  const HONORIFICS = /^(assoc\.?|asst\.?|prof\.?|dr\.?|mr\.?|ms\.?|mrs\.?)$/i;
  const words = name
    .split(/\s+/)
    .filter((word) => word.length > 0 && !HONORIFICS.test(word));

  if (words.length === 0) return "?";
  const first = [...words[0]][0] ?? "";
  const last = words.length > 1 ? ([...words[words.length - 1]][0] ?? "") : "";
  return (first + last).toUpperCase();
}

/**
 * A credited person.
 *
 * No photographs exist for this project, so rather than shipping silhouette
 * placeholders — which read as missing content — each card shows a monogram.
 */
export default function PersonCard({ name, role, className }: PersonCardProps) {
  return (
    <li
      className={cn(
        "flex items-center gap-4 rounded-card border border-border bg-surface p-4",
        "transition-colors duration-300 hover:border-border-strong",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
          "border border-border bg-surface-alt",
          "font-mono text-small font-medium text-primary"
        )}
      >
        {monogram(name)}
      </span>
      <span className="min-w-0">
        <span className="block font-medium text-foreground">{name}</span>
        {role && (
          <span className="block text-small text-foreground-secondary">
            {role}
          </span>
        )}
      </span>
    </li>
  );
}
