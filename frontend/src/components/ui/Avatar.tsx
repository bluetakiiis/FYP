import Image from "next/image";

export type AvatarSize = 48 | 96 | 112;

export interface AvatarProps {
  name?: string;
  src?: string;
  size?: AvatarSize;
  className?: string;
}

function getInitials(name?: string) {
  if (!name) return "";

  const words = name.trim().split(/\s+/);
  const firstInitial = words[0] ? words[0].charAt(0) : "";
  const secondInitial = words[1] ? words[1].charAt(0) : "";
  return `${firstInitial}${secondInitial}`.toUpperCase();
}

export function Avatar({
  name,
  src,
  size = 48,
  className = "",
}: AvatarProps) {
  const initials = getInitials(name);
  let sizeClass = "size-12 text-sm";
  if (size === 96) sizeClass = "size-24 text-2xl";
  if (size === 112) sizeClass = "size-28 text-3xl";

  return (
    <span
      role="img"
      aria-label={name ? `Avatar for ${name}` : "Guest profile"}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-semibold text-primary-dark shadow-account ${sizeClass} ${className}`}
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
