"use client";

import Image, { type StaticImageData } from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type LightboxImage = { src: StaticImageData; alt: string; caption: string };

/** A grid of photos that each open full-size in an accessible dialog. */
export function LightboxGrid({
  images,
  className,
  tileClassName = "aspect-square",
  sizes = "(min-width: 768px) 33vw, 50vw",
}: {
  images: LightboxImage[];
  className?: string;
  tileClassName?: string;
  sizes?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5", className)}>
      {images.map((image, i) => (
        <li key={`${image.caption}-${i}`}>
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className={cn("group relative block w-full overflow-hidden rounded-xl bg-muted text-left", tileClassName)}
                aria-label={`View photo: ${image.caption}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-sm font-medium text-white md:p-4">
                  <span className="line-clamp-2">{image.caption}</span>
                  <ZoomIn className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl bg-black">
              <DialogTitle className="sr-only">{image.caption}</DialogTitle>
              <Image
                src={image.src}
                alt={image.alt}
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="max-h-[80vh] w-full object-contain"
              />
              <DialogDescription className="bg-background p-4 text-center text-sm font-medium text-foreground">
                {image.caption}
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </li>
      ))}
    </ul>
  );
}
