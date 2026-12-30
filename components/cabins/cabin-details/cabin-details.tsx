import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { encodeStaticImage } from "@/lib/static-image";
import { defaultCabinCharacteristics, type LodgeData } from "@/data/cabins";
import { CabinHeroGallery } from "../gallery/cabin-hero-gallery";
import "./cabin-details.css";

export function CabinHero({ cabin }: { cabin: LodgeData }) {
  return (
    <section aria-labelledby="cabin-heading" className="cabin-hero">
      <CabinHeroGallery
        key={cabin.slug}
        name={cabin.name}
        photos={cabin.detailPhotos ?? cabin.photos}
      />
      {/* Outside the scroll track so the title never moves with the photos. */}
      <div className="cabin-hero__title pointer-events-none">
        <p className="text-heading-1 lg:text-editorial-quote font-normal tracking-normal">
          Домик аил
        </p>
        <h1 id="cabin-heading" className="text-heading-1 lg:text-display">
          {cabin.name}
        </h1>
      </div>
    </section>
  );
}

export function CabinMiniGallery({ cabin }: { cabin: LodgeData }) {
  const photos = (cabin.detailPhotos ?? cabin.photos).slice(1, 4);
  if (!photos.length) return null;

  return (
    <section aria-label={`Фотографии дома «${cabin.name}»`} className="hidden bg-[#f7f5f0] py-(--space-large) lg:block">
      <Container className="max-w-[90rem] px-4 lg:px-9">
        {/* Missing photos leave free columns; never duplicate or borrow images. */}
        <ul className="grid grid-cols-3 gap-(--space-medium)">
          {photos.map(({ image, alt, objectPosition, desktopObjectPosition }) => (
            <li key={image.src} className="relative aspect-[446/420] min-w-0">
              <Image
                src={encodeStaticImage(image)}
                alt={alt}
                fill
                sizes="(min-width: 1440px) 446px, calc((100vw - 104px) / 3)"
                placeholder="blur"
                className="object-cover"
                style={{ objectPosition: desktopObjectPosition ?? objectPosition }}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AboutCabin({ cabin }: { cabin: LodgeData }) {
  const description = cabin.detailedDescription?.length
    ? cabin.detailedDescription
    : cabin.description;
  const characteristics = cabin.characteristics ?? defaultCabinCharacteristics;

  return (
    <section aria-labelledby="about-cabin-heading" className="cabin-about bg-[#f7f5f0] text-[#222]">
      <Container className="max-w-[90rem] px-4 lg:px-9">
        <h2 id="about-cabin-heading" className="text-editorial-quote font-normal tracking-normal">
          О доме
        </h2>
        <div className="cabin-about__columns">
          <div className="cabin-about__description text-body lg:text-[1.375rem] lg:leading-[2.125rem]">
            {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="cabin-about__details">
            {!!characteristics.length && (
              <div>
                <h3 className="text-heading-3 mb-(--space-large) lg:mb-(--space-medium) lg:text-center">
                  Характеристики
                </h3>
                <ul role="list" className="text-body lg:text-[1.375rem] lg:leading-[2.125rem]">
                  {characteristics.map(({ label, value }) => (
                    <li key={label}>
                      {label}{value && <> — <span className="whitespace-nowrap">{value}</span></>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Button
              href="#booking"
              className="mt-auto min-h-14 w-full rounded-xl border-0 bg-[#916c56] text-background"
            >
              Забронировать
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
