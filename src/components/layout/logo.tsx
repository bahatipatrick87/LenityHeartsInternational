import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logoMark from "@/assets/brand/lho-mark.png";
import logoFull from "@/assets/brand/lho-logo.png";

/** The official heart mark (cropped from the full logo), on its own navy tile. */
export function LogoMark({ className, sizes = "48px" }: { className?: string; sizes?: string }) {
  return (
    <Image
      src={logoMark}
      alt=""
      sizes={sizes}
      preload
      className={cn("size-11 shrink-0 rounded-[9px] shadow-sm ring-1 ring-black/5", className)}
    />
  );
}

/** Header/menu logo: heart mark + wordmark set in the site's fonts, so it stays crisp at small sizes. */
export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label="Lenity Hearts Organisation — home">
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className={cn("font-display text-xl font-semibold tracking-tight", inverted ? "text-white" : "text-primary")}>
        Lenity Hearts
      </span>
    </Link>
  );
}

/** The official logo (heart + "Lenity Hearts" wordmark on navy), for dark sections such as the footer. */
export function LogoFull({ className, sizes = "176px" }: { className?: string; sizes?: string }) {
  return (
    <Link href="/" aria-label="Lenity Hearts Organisation — home" className="inline-block">
      <Image
        src={logoFull}
        alt="Lenity Hearts logo"
        sizes={sizes}
        className={cn("h-auto w-44 rounded-2xl shadow-lg ring-1 ring-white/10", className)}
      />
    </Link>
  );
}
