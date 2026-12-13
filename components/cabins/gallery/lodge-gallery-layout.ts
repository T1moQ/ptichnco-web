import type { LodgeComposition } from "@/data/cabins";

// Calculated by the server section and shared with its client gallery.
export function getLodgeGalleryLayout(composition?: LodgeComposition) {
  const wideLeft = composition === "wide-left";
  const stackedBelow = composition === "stacked-below-right";
  const wideBelow = composition === "wide-below-left";
  const asymmetricBelow = composition === "asymmetric-below-center";

  return {
    wideLeft,
    stackedBelow,
    wideBelow,
    asymmetricBelow,
    below: stackedBelow || wideBelow || asymmetricBelow,
  };
}

export type LodgeGalleryLayout = ReturnType<typeof getLodgeGalleryLayout>;
