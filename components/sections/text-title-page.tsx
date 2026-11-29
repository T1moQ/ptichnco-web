import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

type TextTitlePageProps = {
  children?: ReactNode;
  headingId?: string;
  variant?: "statement" | "editorial";
};

export function TextTitlePage({
  children,
  headingId = "text-title-heading",
  variant = "statement",
}: TextTitlePageProps = {}) {
  return (
    <section
      aria-labelledby={headingId}
      className="bg-[#f7f5f0] py-20 text-center text-[#222] lg:py-15"
    >
      <Container className="max-w-7xl">
        {/* The homepage retains its measured 24/29 and 48/58 styles.
            Editorial copy uses the responsive Cormorant Garamond tokens. */}
        <h2
          id={headingId}
          className={variant === "editorial"
            ? "text-editorial-quote font-normal tracking-normal"
            : "text-heading-1 text-2xl leading-[1.8125rem] font-bold lg:text-heading-1 lg:leading-[3.625rem]"
          }
        >
          {children ?? <>
            <span className="block">Мы сделали место не для того,</span>{" "}
            <span className="block">чтобы заполнить ваш день.</span>{" "}
            <span className="block">А чтобы освободить его.</span>
          </>}
        </h2>
      </Container>
    </section>
  );
}
