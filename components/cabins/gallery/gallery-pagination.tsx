import type { LodgeData } from "@/data/cabins";

export function GalleryPagination({ photos, activeIndex }: Pick<LodgeData, "photos"> & {
  activeIndex: number;
}) {
  return (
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
}
