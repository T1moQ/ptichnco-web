import { BellOff, Coffee, Heart, House, Image as Landscape, Thermometer, Wifi, type LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import quietPhoto from "@/public/images/cabins/amenities/Фото 06.05.2026, 13 08 38.jpg";
import viewsPhoto from "@/public/images/cabins/amenities/photo_2026-11-29_13-15-08.jpg";
import homesPhoto from "@/public/images/cabins/amenities/Фото 06.05.2026, 12 47 13.jpg";
import atmospherePhoto from "@/public/images/cabins/amenities/Фото 06.05.2026, 20 46 17.jpg";

export type Amenity = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: StaticImageData | null;
  alt: string;
};

// Draft descriptions awaiting owner approval; no unconfirmed service details.
// Replace image: null with a static photo import and update alt to supply media.
export const amenities: readonly [Amenity, ...Amenity[]] = [
  {
    id: "quiet",
    icon: BellOff,
    title: "Тишина и покой",
    description: "Время для отдыха без спешки, в своём ритме.",
    image: quietPhoto,
    alt: "Кровать с зелёным покрывалом в деревянном интерьере при тёплом свете ламп",
  },
  {
    id: "care",
    icon: Heart,
    title: "Заботливый персонал",
    description: "Внимание к гостям и простое человеческое общение.",
    image: null,
    alt: "Временная заглушка фотографии: заботливый персонал",
  },
  {
    id: "views",
    icon: Landscape,
    title: "Шикарные виды",
    description: "Горы и природа Алтая — часть впечатлений от поездки.",
    image: viewsPhoto,
    alt: "Горные склоны, река и низкие облака над долиной Алтая",
  },
  {
    id: "homes",
    icon: House,
    title: "Уютные дома",
    description: "Место, где можно устроиться поудобнее и отдохнуть.",
    image: homesPhoto,
    alt: "Деревянный обеденный стол у окна с бело-голубыми шторами",
  },
  {
    id: "wifi",
    icon: Wifi,
    title: "Бесплатный Wi-Fi",
    description: "Возможность оставаться на связи во время отдыха.",
    image: null,
    alt: "Временная заглушка фотографии: бесплатный Wi-Fi",
  },
  {
    id: "breakfast",
    icon: Coffee,
    title: "Вкуснейшие завтраки",
    description: "Неспешное начало дня за завтраком.",
    image: null,
    alt: "Временная заглушка фотографии: завтраки",
  },
  {
    id: "atmosphere",
    icon: Thermometer,
    title: "Тёплая атмосфера",
    description: "Простые моменты, из которых складывается отдых.",
    image: atmospherePhoto,
    alt: "Сервированный стол при свечах у окон с видом на территорию",
  },
];
