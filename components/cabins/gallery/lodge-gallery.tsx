"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { encodeStaticImage } from "@/lib/static-image";
import type { LodgeData } from "@/data/cabins";

export function LodgeGallery({
  name,
  photos,
  composition = "portraits-right",
  variant = "catalogue",
}: Pick<LodgeData, "name" | "photos" | "composition"> & {
  variant?: "catalogue" | "hero";
}) {
  const isHero = variant === "hero";
  const wideLeft = composition === "wide-left";
  const stackedBelow = composition === "stacked-below-right";
  const wideBelow = composition === "wide-below-left";
  const asymmetricBelow = composition === "asymmetric-below-center";
  const galleryBelow = stackedBelow || wideBelow || asymmetricBelow;
  const isSlider = photos.length > 1 && (isHero || !stackedBelow);
  const sizes = stackedBelow
    ? "(min-width: 1440px) 427px, (min-width: 1024px) calc((100vw - 160px) / 3), calc(100vw - 32px)"
    : wideBelow
      ? "(min-width: 1440px) 1312px, (min-width: 1024px) calc(100vw - 128px), calc((100vw - 32px) * 1.89)"
      : wideLeft
        ? "(min-width: 1440px) 997px, (min-width: 1024px) calc((100vw - 160px) * 0.779), calc((100vw - 32px) * 2.25)"
        : "(min-width: 1440px) 284px, (min-width: 1024px) 20vw, calc(100vw - 32px)";
  const trackRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    // Mobile slides occupy the full track width, with no gap. Clamping also
    // handles Safari's elastic overscroll. Desktop has no horizontal overflow.
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.max(0, Math.min(photos.length - 1, index)));
  }, [photos.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isSlider) return;
    const observer = new ResizeObserver(syncActiveSlide);
    observer.observe(track);
    return () => observer.disconnect();
  }, [syncActiveSlide, isSlider]);

  function onKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    const track = trackRef.current;
    if (!track || !isSlider || track.scrollWidth <= track.clientWidth) return;
    let target: number;
    switch (event.key) {
      case "ArrowRight": target = activeIndex + 1; break;
      case "ArrowLeft": target = activeIndex - 1; break;
      case "Home": target = 0; break;
      case "End": target = photos.length - 1; break;
      default: return;
    }
    event.preventDefault();
    track.scrollTo({
      left: Math.max(0, Math.min(photos.length - 1, target)) * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const pagination = isSlider && (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center lg:hidden">
      <div aria-hidden="true" className="flex h-6 items-center gap-2.5 rounded-full bg-black/20 px-4">
        {photos.map(({ image }, index) => (
          <span
            key={image.src}
            className={`h-2.5 rounded-full bg-[#797979] ${index === activeIndex ? "w-6" : "w-2.5"}`}
          />
        ))}
      </div>
      <span role="status" aria-atomic="true" className="sr-only">
        Фото {activeIndex + 1} из {photos.length}
      </span>
    </div>
  );

  if (isHero) {
    return (
      <div className="relative h-full min-w-0">
        <ol
          ref={trackRef}
          tabIndex={isSlider ? 0 : undefined}
          aria-label={`Фотографии дома «${name}».${isSlider ? " Для пролистывания используйте стрелки влево и вправо." : ""}`}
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
        {pagination}
      </div>
    );
  }

  return (
    <div className={`relative min-w-0 ${galleryBelow
      ? "lg:col-start-1 lg:row-start-2"
      : `lg:row-start-1 ${wideLeft ? "lg:col-start-1" : "lg:col-start-2"}`
    }`}>
      <ol
        ref={trackRef}
        tabIndex={isSlider ? 0 : undefined}
        aria-label={`Фотографии дома «${name}».${isSlider ? " Для пролистывания используйте стрелки влево и вправо." : ""}`}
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
      {pagination}
    </div>
  );
}
