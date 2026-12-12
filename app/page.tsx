import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { sharedOpenGraph } from "@/lib/seo";
import { Activities } from "@/components/home/activities/activities";
import { BitePhrase } from "@/components/home/bite-phrase";
import { Booking } from "@/components/booking/booking";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/shared/hero/hero";
import { Intro } from "@/components/shared/intro";
import { LodgesStickyScroll } from "@/components/home/lodges-sticky-scroll/lodges-sticky-scroll";
import { TextTitlePage } from "@/components/shared/text-title-page";

const title = "Ptich&Co — отдых в Горном Алтае";
const description =
  "Уютные гостевые дома в Горном Алтае. Тишина, природа, горные пейзажи и комфортный отдых в Ptich&Co.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, title, description, url: "/" },
};

export default function Home() {
  return (
    <SiteShell overlayHeader>
      <Hero />
      <Booking
        experimentalWidget={process.env.BOOKING_WIDGET_EXPERIMENT === "true"}
      />
      <Intro />
      <LodgesStickyScroll />
      <TextTitlePage />
      <BitePhrase />
      <Activities />
      <FinalCta />
    </SiteShell>
  );
}
