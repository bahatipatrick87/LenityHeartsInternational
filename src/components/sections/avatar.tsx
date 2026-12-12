import Image from "next/image";
import { cn } from "@/lib/utils";

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Round portrait that falls back to initials until a photo URL is supplied. */
export function Avatar({ name, photo, className, sizes = "64px" }: { name: string; photo?: string; className?: string; sizes?: string }) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full border border-primary/10 bg-gradient-to-br from-primary-soft to-secondary-soft font-display font-semibold text-primary",
        className,
      )}
    >
      {photo ? (
        <Image src={photo} alt={name} fill sizes={sizes} className="object-cover object-[center_20%]" />
      ) : (
        <span role="img" aria-label={`Photo placeholder for ${name}`}>
          {initials(name)}
        </span>
      )}
    </span>
  );
}
