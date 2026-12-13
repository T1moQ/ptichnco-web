"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { encodeStaticImage } from "@/lib/static-image";
import type { LodgeData } from "@/data/cabins";
import { GalleryPagination } from "./gallery-pagination";
import { useGalleryNavigation } from "./use-gallery-navigation";

export function CabinHeroGallery({ name, photos }: Pick<LodgeData, "name" | "photos">) {
  const isSlider = photos.length > 1;
  const { trackRef, activeIndex, canNavigate, syncActiveSlide, onKeyDown } =
    useGalleryNavigation(photos.length, isSlider);

  return (
    <div className="relative h-full min-w-0">
      <ol
        ref={trackRef}
        tabIndex={canNavigate ? 0 : undefined}
        aria-label={`Фотографии дома «${name}».${canNavigate ? " Для пролистывания используйте стрелки влево и вправо." : ""}`}
        onScroll={isSlider ? syncActiveSlide : undefined}
        onKeyDown={isSlider ? onKeyDown : undefined}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline focus-visible:-outline-offset-4 [&::-webkit-scrollbar]:hidden lg:overflow-x-hidden"
      >
        {photos.map(({ image, alt, objectPosition, desktopObjectPosition }, index) => (
          <li
            key={image.src}
            aria-label={`${index + 1} из ${photos.length}`}
            className={`relative h-full min-w-0 shrink-0 basis-full snap-start snap-always${index > 0 ? " lg:hidden" : ""}`}
          >
            <Image
              src={encodeStaticImage(image)}
              alt={alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
              placeholder="blur"
              className="object-cover [object-position:var(--lodge-image-position)] lg:[object-position:var(--lodge-desktop-image-position)]"
              style={{
                "--lodge-image-position": objectPosition ?? "center",
                "--lodge-desktop-image-position": desktopObjectPosition ?? objectPosition ?? "center",
              } as CSSProperties}
            />
          </li>
        ))}
      </ol>
      {isSlider && <GalleryPagination photos={photos} activeIndex={activeIndex} />}
    </div>
  );
}
