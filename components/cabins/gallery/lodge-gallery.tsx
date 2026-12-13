"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { encodeStaticImage } from "@/lib/static-image";
import type { LodgeData } from "@/data/cabins";
import { GalleryPagination } from "./gallery-pagination";
import { useGalleryNavigation } from "./use-gallery-navigation";
import type { LodgeGalleryLayout } from "./lodge-gallery-layout";

export function LodgeGallery({
  name,
  photos,
  layout,
}: Pick<LodgeData, "name" | "photos"> & { layout: LodgeGalleryLayout }) {
  const { wideLeft, stackedBelow, wideBelow, asymmetricBelow, below: galleryBelow } = layout;
  const isSlider = photos.length > 1 && !stackedBelow;
  const { trackRef, activeIndex, canNavigate, syncActiveSlide, onKeyDown } =
    useGalleryNavigation(photos.length, isSlider);
  const sizes = stackedBelow
    ? "(min-width: 1440px) 427px, (min-width: 1024px) calc((100vw - 160px) / 3), calc(100vw - 32px)"
    : wideBelow
      ? "(min-width: 1440px) 1312px, (min-width: 1024px) calc(100vw - 128px), calc((100vw - 32px) * 1.89)"
      : wideLeft
        ? "(min-width: 1440px) 997px, (min-width: 1024px) calc((100vw - 160px) * 0.779), calc((100vw - 32px) * 2.25)"
        : "(min-width: 1440px) 284px, (min-width: 1024px) 20vw, calc(100vw - 32px)";

  return (
    <div className={`relative min-w-0 ${galleryBelow
      ? "lg:col-start-1 lg:row-start-2"
      : `lg:row-start-1 ${wideLeft ? "lg:col-start-1" : "lg:col-start-2"}`
    }`}>
      <ol
        ref={trackRef}
        tabIndex={canNavigate ? 0 : undefined}
        aria-label={`Фотографии дома «${name}».${canNavigate ? " Для пролистывания используйте стрелки влево и вправо." : ""}`}
        onScroll={isSlider ? syncActiveSlide : undefined}
        onKeyDown={isSlider ? onKeyDown : undefined}
        className={stackedBelow
          ? "grid gap-2 lg:grid-cols-3 lg:gap-4"
          : wideBelow
            ? "grid"
            : `flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline focus-visible:outline-offset-4 [&::-webkit-scrollbar]:hidden ${asymmetricBelow
              ? "lg:grid lg:grid-cols-[minmax(0,227fr)_minmax(0,95fr)] lg:items-start lg:gap-6 lg:overflow-visible"
              : `lg:auto-cols-fr lg:grid lg:grid-flow-col lg:gap-2.5 lg:overflow-visible ${wideLeft ? "lg:aspect-[997/431]" : "lg:aspect-[436/209]"}`
            }`
        }
      >
        {photos.map(({ image, alt, objectPosition, desktopObjectPosition }, index) => (
          <li
            key={image.src}
            aria-label={`${index + 1} из ${photos.length}`}
            className={stackedBelow
              // 288×216 mobile tiles; three equal 426.67×421 desktop tiles.
              ? "relative min-w-0 aspect-4/3 lg:aspect-[1280/1263]"
              : wideBelow
                ? "relative min-w-0 aspect-2/3 lg:aspect-[1312/539]"
                : asymmetricBelow
                  ? `relative aspect-2/3 min-w-0 shrink-0 basis-full snap-start snap-always overflow-hidden ${index === 0 ? "lg:aspect-[227/150]" : "lg:aspect-square"}`
                : "relative aspect-2/3 min-w-0 shrink-0 basis-full snap-start snap-always lg:aspect-auto"
            }
          >
            <Image
              src={encodeStaticImage(image)}
              alt={alt}
              fill
              sizes={asymmetricBelow
                ? index === 0
                  ? "(min-width: 1440px) 908px, (min-width: 1024px) calc((100vw - 152px) * 0.705), calc((100vw - 32px) * 1.55)"
                  : "(min-width: 1440px) 380px, (min-width: 1024px) calc((100vw - 152px) * 0.295), calc(100vw - 32px)"
                : sizes
              }
              placeholder="blur"
              className={`object-cover${asymmetricBelow && index === 0 ? " scale-[1.55] origin-[68%_76%] lg:scale-100" : ""}${objectPosition || desktopObjectPosition
                ? " [object-position:var(--lodge-image-position)] lg:[object-position:var(--lodge-desktop-image-position)]"
                : ""
              }`}
              style={objectPosition || desktopObjectPosition ? {
                "--lodge-image-position": objectPosition ?? "center",
                "--lodge-desktop-image-position": desktopObjectPosition ?? objectPosition ?? "center",
              } as CSSProperties : undefined}
            />
          </li>
        ))}
      </ol>
      {isSlider && <GalleryPagination photos={photos} activeIndex={activeIndex} />}
    </div>
  );
}
