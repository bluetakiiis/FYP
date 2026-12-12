import Image from "next/image";

export type AvatarSize = 48 | 96 | 112;

export interface AvatarProps {
  name?: string;
  src?: string;
  size?: AvatarSize;
  className?: string;
}

function getInitials(name?: string) {
  return (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Avatar({
  name,
  src,
  size = 48,
  className = "",
}: AvatarProps) {
  const initials = getInitials(name);
  const sizeClass =
    size === 112
      ? "size-28 text-3xl"
      : size === 96
        ? "size-24 text-2xl"
        : "size-12 text-sm";

  return (
    <span
      role="img"
      aria-label={name ? `Avatar for ${name}` : "Guest profile"}
      className={[
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-semibold text-primary-dark shadow-account",
        sizeClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          width={size}
          height={size}
          unoptimized
          className="h-full w-full object-cover"
        />
      ) : initials ? (
        <span aria-hidden="true">{initials}</span>
      ) : (
        <svg
          aria-hidden="true"
          className="size-1/2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      )}
    </span>
  );
}
