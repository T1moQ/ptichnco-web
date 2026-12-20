// Public expectations from data/cabins.ts. Do not import its JPEG modules into
// Playwright's Node process. Update this small contract when inventory/media change.
export const cabins = [
  { slug: "duplex", name: "Дуплекс", cataloguePhotos: 3, detailPhotos: 3, catalogueSlider: true },
  { slug: "gzhel", name: "Гжель", cataloguePhotos: 1, detailPhotos: 1, catalogueSlider: false },
  { slug: "provence", name: "Прованс", cataloguePhotos: 3, detailPhotos: 4, catalogueSlider: false },
  { slug: "nizhniy", name: "Нижний", cataloguePhotos: 1, detailPhotos: 1, catalogueSlider: false },
  { slug: "listya", name: "Листья", cataloguePhotos: 2, detailPhotos: 2, catalogueSlider: true },
] as const;

export const routes = [
  { path: "/", title: "Ptich&Co — отдых в Горном Алтае", heading: /Место, где можно\s*никуда не спешить/ },
  { path: "/cabins", title: "Наши дома | Ptich&Co", heading: "Гостевые дома в стиле алтайских аилов" },
  ...cabins.map(({ slug, name }) => ({ path: `/cabins/${slug}`, title: `${name} | Ptich&Co`, heading: name })),
];

export const missingRoutes = ["/e2e-missing-page", "/cabins/e2e-missing-house"];
export const notFoundHeading = "Кажется, мы немного сбились с тропы";
export const canonicalOrigin = "https://ptich-n-co.ru";

// Independent expectation for the deployed artifact, not inferred from its HTML.
export const productionSite = process.env.E2E_SITE_ENV === "production";
