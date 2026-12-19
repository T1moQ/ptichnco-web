import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Страница не найдена | Ptich&Co",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main className="not-found" aria-labelledby="not-found-heading">
        <div className="not-found__watermark" aria-hidden="true">
          <Image
            src="/images/brand/logo.svg"
            alt=""
            width={971}
            height={979}
            className="not-found__logo"
          />
        </div>
        <div className="not-found__content">
          <p className="not-found__code text-heading-1">404</p>
          <h1 id="not-found-heading" className="not-found__heading text-editorial-quote">
            <span className="block">Кажется, мы немного</span>{" "}
            <span className="block">сбились с тропы</span>
          </h1>
          <Button href="/" className="not-found__button">
            На главную
            <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
