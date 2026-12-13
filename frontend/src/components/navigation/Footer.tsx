import Link from "next/link";

export interface FooterLink {
  href: string;
  label: string;
}

export interface FooterProps {
  links?: FooterLink[];
  tagline?: string;
  disclaimer?: string;
  className?: string;
}

export function Footer({
  links = [],
  tagline,
  disclaimer,
  className = "",
}: FooterProps) {
  return (
    <footer
      className={[
        "border-t border-border bg-background/85 text-muted",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-semibold text-text">LeafLine</span>
          {tagline && (
            <>
              <span aria-hidden="true" className="mx-2 text-primary">
                ·
              </span>
              {tagline}
            </>
          )}
        </p>
        {disclaimer && <p>{disclaimer}</p>}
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
