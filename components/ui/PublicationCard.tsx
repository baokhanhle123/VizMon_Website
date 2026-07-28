import { cn } from "@/utils";
import type { Publication } from "@/types";

interface PublicationCardProps {
  publication: Publication;
  title: string;
  note: string;
  typeLabel: string;
  className?: string;
}

/**
 * One citation.
 *
 * Renders as plain text while `url` and `doi` are unset — both SoMeT 2026
 * papers are camera-ready but the proceedings are not out, so there is
 * nothing to link to yet. Setting either field turns the title into a link
 * with no change here.
 */
export default function PublicationCard({
  publication,
  title,
  note,
  typeLabel,
  className,
}: PublicationCardProps) {
  const { authors, venue, year, url, doi, type } = publication;
  const href = url ?? (doi ? `https://doi.org/${doi}` : undefined);

  return (
    <li
      className={cn(
        "rounded-card border border-border bg-surface p-6",
        "transition-colors duration-300 hover:border-border-strong",
        className
      )}
    >
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span
          className={cn(
            "rounded-full border px-3 py-1 font-mono text-mono-sm",
            type === "paper"
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-surface-alt text-foreground-secondary"
          )}
        >
          {typeLabel}
        </span>
        <span className="font-mono text-mono-sm text-foreground-muted">
          {year}
        </span>
      </div>

      <h3 className="text-h4 text-foreground">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>

      {/* Not a list element: this is a citation's author string, and screen
          readers should read it as one continuous line. */}
      <p className="mt-3 text-small text-foreground-secondary">
        {authors.join(", ")}
      </p>
      <p className="mt-1 text-small text-foreground-muted">
        <cite className="not-italic">{venue}</cite>
      </p>
      <p className="mt-4 text-small text-foreground-secondary">{note}</p>
    </li>
  );
}
