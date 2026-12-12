import Link from "next/link";

export interface FooterLink {
  href: string;
  label: string;
}

export interface FooterProps {
  links?: FooterLink[];
  tagline?: string;
  copyright?: string;
  className?: string;
}

export function Footer({
  links = [],
  tagline,
  copyright,
  className = "",
}: FooterProps) {
  return (
    <footer
      className={[
        "border-t border-border bg-background text-muted",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <p className="font-semibold text-text">LeafLine</p>
            {tagline && <p className="text-sm">{tagline}</p>}
          </div>
          {copyright && <p className="mt-1 text-xs">{copyright}</p>}
        </div>
        {links.length > 0 && (
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
