import type { StaticImageData } from "next/image";
import duplexLivingRoom from "@/public/images/cabins/duplex/Фото 30.04.2026, 04 51 29.jpg";
import duplexBathroom from "@/public/images/cabins/duplex/Фото 30.04.2026, 04 53 27.jpg";
import duplexDome from "@/public/images/cabins/duplex/Фото 30.04.2026, 04 51 35.jpg";
import gzhelInterior from "@/public/images/cabins/gzhel/Фото 06.05.2026, 12 52 00.jpg";
import provenceHero from "@/public/images/cabins/provans/Фото 06.05.2026, 12 33 56.jpg";
import provenceBed from "@/public/images/cabins/provans/Фото 06.05.2026, 12 35 20.jpg";
import provenceTerrace from "@/public/images/cabins/provans/Фото 06.05.2026, 12 34 31.jpg";
import provenceCups from "@/public/images/cabins/provans/Фото 06.05.2026, 12 36 35.jpg";
import nizhniyInterior from "@/public/images/cabins/nizhniy/04A27CEE-F518-4515-9FD0-04DF22BC7633_1_201_a.jpeg";
import listyaInterior from "@/public/images/cabins/listya/Фото 06.05.2026, 13 05 59.jpg";
import listyaKey from "@/public/images/cabins/listya/Фото 06.05.2026, 13 05 04.jpg";

export type LodgeComposition = "portraits-right" | "wide-left" | "stacked-below-right" | "wide-below-left" | "asymmetric-below-center";

export type LodgePhoto = {
  image: StaticImageData;
  alt: string;
  objectPosition?: string;
  desktopObjectPosition?: string;
};

export type LodgeData = {
  name: string;
  subtitle: string;
  description: readonly string[];
  photos: readonly [LodgePhoto, ...LodgePhoto[]];
  // Detail-page overrides leave the catalogue's compositions and crops intact.
  // The first detail photo is the Hero; up to three following photos form
  // the desktop mini gallery. Mobile shows the entire array in the Hero.
  detailPhotos?: readonly [LodgePhoto, ...LodgePhoto[]];
  detailedDescription?: readonly string[];
  // Omit to use the shared defaults; provide a list to override for this house.
  characteristics?: readonly { label: string; value?: string }[];
  slug: string;
  composition?: LodgeComposition;
};

// Temporary shared characteristics until individual house specifications arrive.
export const defaultCabinCharacteristics: NonNullable<LodgeData["characteristics"]> = [
  { label: "Площадь с учётом второго этажа", value: "35 м²" },
  { label: "Максимальное количество гостей", value: "4" },
  { label: "Спальные места", value: "2" },
  { label: "Санузел с душем, массажной зоной для стоп и тёплым полом" },
  { label: "Косметические принадлежности и полотенца" },
  { label: "Холодильник" },
  { label: "Электрочайник" },
  { label: "СВЧ-печь" },
  { label: "Набор посуды" },
  { label: "Терраса-балкончик" },
];

export const cabins: readonly LodgeData[] = [
  {
    name: "Дуплекс",
    subtitle: "Для двоих.",
    description: [
      "Самый просторный из наших аилов. Купол высотой 5,5 метров создаёт огромное воздушное пространство — тот случай, когда фотография не совсем передаёт ощущение внутри.",
      "Место, где вы проведёте романтический отпуск, свадебное путешествие, выходные без детей.",
    ],
    detailedDescription: [
      "Место, где вы с удовольствием проведёте романтический отпуск, свадебное путешествие или выходные без детей! Аил чётко зонирован: гостиная расположена на нижнем уровне, спальня — на верхнем. В интерьере предусмотрено несколько сценариев освещения и акцентные розовые детали. Если вы любите розовый цвет так же, как и мы, то дополнительно получите ещё и цветотерапию!",
    ],
    photos: [
      { image: duplexLivingRoom, alt: "Розовый диван и обеденный стол у окна в Дуплексе" },
      { image: duplexBathroom, alt: "Раковина и зеркало у окна в ванной Дуплекса" },
      { image: duplexDome, alt: "Деревянный купол и подвесной светильник в Дуплексе" },
    ],
    slug: "duplex",
  },
  {
    name: "Гжель",
    subtitle: "Белый и голубой.",
    description: ["Светлый уютный интерьер с характерными деталями в стиле гжель."],
    detailedDescription: [
      "Воздушный, светлый интерьер в бело-голубых цветах Гжели с милыми деталями ручной работы. На первом уровне расположены объединённые гостиная, спальня и обеденная зона, на втором — спальное место. А на небольшой террасе открывается незабываемый вид на горы, реку и закат.",
    ],
    photos: [
      {
        image: gzhelInterior,
        alt: "Кровать с синим покрывалом и бело-голубые шторы в доме «Гжель»",
      },
    ],
    slug: "gzhel",
    composition: "wide-left",
  },
  {
    name: "Прованс",
    subtitle: "Лёгкость и простота.",
    description: ["Воздушный, спокойный интерьер с самым лучшим видом на луг и горы."],
    detailedDescription: [
      "Необыкновенный дом с высотой купола 5,5 м в самой высокой точке! Это даёт огромное воздушное пространство над головой, дарит глубокий сон и расширяет пространство внутри и снаружи. На верхнем уровне расположилась чил-аут зона со спальным местом — дети будут в восторге!",
    ],
    detailPhotos: [
      {
        image: provenceHero,
        alt: "Кровать, зеркала в деревянных рамах и вешалки в доме «Прованс»",
        objectPosition: "34% center",
        desktopObjectPosition: "center 48%",
      },
      { image: provenceBed, alt: "Кровать и настенные светильники в доме «Прованс»" },
      { image: provenceTerrace, alt: "Обеденный стол у стеклянной двери на террасу в доме «Прованс»" },
      { image: provenceCups, alt: "Голубые и белые чашки на деревянной полке в доме «Прованс»" },
    ],
    photos: [
      { image: provenceBed, alt: "Кровать и настенные светильники в доме «Прованс»" },
      {
        image: provenceTerrace,
        alt: "Обеденный стол у стеклянной двери на террасу в доме «Прованс»",
        objectPosition: "center 60%",
        desktopObjectPosition: "center 75%",
      },
      { image: provenceCups, alt: "Голубые и белые чашки на деревянной полке в доме «Прованс»" },
    ],
    slug: "provence",
    composition: "stacked-below-right",
  },
  {
    name: "Нижний",
    subtitle: "Современный и спокойный.",
    description: ["Лучший аил для любителей уединённого отдыха: вы будете видеть то же, что и жители других домов, а вас на террасе не увидит никто."],
    detailedDescription: [
      "Дом с самым удачным расположением для интровертов! Он находится на территории ниже других аилов, поэтому максимальная приватность и великолепный вид вам обеспечены. Интересные интерьерные находки делают пребывание в домике запоминающимся и приятным.",
    ],
    photos: [
      {
        image: nizhniyInterior,
        alt: "Деревянная лестница, белая дверь и обеденный стол в доме «Нижний»",
        objectPosition: "45% center",
        desktopObjectPosition: "center 80%",
      },
    ],
    slug: "nizhniy",
    composition: "wide-below-left",
  },
  {
    name: "Листья",
    subtitle: "Дом с собственной деталью.",
    description: ["В центре интерьера — необычное панно ручной работы."],
    detailedDescription: [
      "Изюминка и центр притяжения в этом аиле — роскошное одноимённое панно ручной работы! Необычные светильники, запах дерева, забавные интерьерные детали и текстиль — всё настраивает на спокойный отдых и релакс.",
    ],
    photos: [
      {
        image: listyaInterior,
        alt: "Кровать с зелёным покрывалом и настенное панно в доме «Листья»",
        desktopObjectPosition: "center 60%",
      },
      {
        image: listyaKey,
        alt: "Ключ от дома «Листья» с брелоком в виде листа на ладони",
        desktopObjectPosition: "center 60%",
      },
    ],
    slug: "listya",
    composition: "asymmetric-below-center",
  },
];
