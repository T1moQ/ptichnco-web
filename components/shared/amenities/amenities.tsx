"use client";

import { Image as ImagePlaceholder } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { encodeStaticImage } from "@/lib/static-image";
import { amenities } from "./amenities-data";
import "./amenities.css";

export function Amenities() {
  const [activeId, setActiveId] = useState(amenities[0].id);
  const active = amenities.find(({ id }) => id === activeId) ?? amenities[0];

  return (
    <section aria-labelledby="amenities-heading" className="bg-[#f7f5f0] py-9 text-[#222] lg:py-16">
      <Container className="grid max-w-[90rem] gap-y-4 px-4 lg:grid-cols-[minmax(0,615fr)_minmax(0,537fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:gap-y-6 lg:px-32">
        <h2 id="amenities-heading" className="text-heading-2 text-center lg:col-start-1 lg:row-start-1 lg:text-left lg:font-normal lg:tracking-normal">
          Включенные удобства
        </h2>

        <div role="group" aria-labelledby="amenities-heading" className="amenities-options mx-auto grid w-fit gap-2 lg:col-start-1 lg:row-start-2 lg:mx-0 lg:w-full lg:max-w-[28rem] lg:grid-cols-[repeat(5,3.5rem)] lg:justify-between lg:gap-x-0 lg:gap-y-6">
          {amenities.map(({ id, icon: Icon, title }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === activeId}
              aria-controls="amenities-photo amenities-details"
              title={title}
              onClick={() => setActiveId(id)}
              className="amenities-option flex min-h-(--control-min-height) cursor-pointer items-center gap-(--space-small) rounded-sm text-left lg:size-14 lg:justify-center"
            >
              <Icon
                size={40}
                strokeWidth={2}
                aria-hidden="true"
                className={`shrink-0 lg:size-12 ${id === activeId ? "text-(--header-control-color)" : "text-current"}`}
              />
              <span className="text-ui-label font-normal tracking-normal lg:sr-only">{title}</span>
            </button>
          ))}
        </div>

        {/* Stable 288×200 mobile and 537×510 desktop frames, including placeholders.
            A new keyed Image shows its blur preview instead of the previous photo. */}
        <div id="amenities-photo" className="relative aspect-[36/25] min-w-0 overflow-hidden bg-[#ebe8e1] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:aspect-[179/170] lg:self-start">
          {active.image ? (
            <Image
              key={active.id}
              src={encodeStaticImage(active.image)}
              alt={active.alt}
              fill
              sizes="(min-width: 1440px) 537px, (min-width: 1024px) calc((100vw - 288px) * 0.4662), calc(100vw - 32px)"
              placeholder="blur"
              className="object-cover"
            />
          ) : (
            <div role="img" aria-label={active.alt} className="absolute inset-0 flex flex-col items-center justify-center gap-(--space-medium) p-6 text-center">
              <ImagePlaceholder size={48} strokeWidth={1.5} aria-hidden="true" className="text-(--header-control-color)" />
              <p className="text-ui-label">Фотография появится позже</p>
            </div>
          )}
        </div>

        {/* Invisible panels still occupy their shared grid cell: the longest
            title/description reserves height at every width and text zoom. */}
        <div id="amenities-details" aria-live="polite" aria-atomic="true" className="mt-2 grid min-w-0 text-center lg:col-start-1 lg:row-start-3 lg:mt-0 lg:self-start lg:text-left">
          {amenities.map(({ id, title, description }) => (
            <div key={id} aria-hidden={id !== activeId} className={`col-start-1 row-start-1 ${id !== activeId ? "invisible pointer-events-none" : ""}`}>
              <h3 className="text-heading-3 lg:text-2xl lg:leading-8">{title}</h3>
              <p className="text-body mt-(--space-small) leading-5 lg:text-xl lg:leading-6">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
