import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Amenities } from "@/components/sections/amenities";
import { Booking } from "@/components/sections/booking";
import { cabins } from "@/components/sections/cabins-data";
import { Container } from "@/components/ui/container";

// With Cache Components, wait for unknown params to resolve before sending a
// fallback shell, so notFound() produces HTTP 404 rather than a streamed 200.
export const ensureStatic = "navigation";

function getCabin(slug: string) {
  const cabin = cabins.find((item) => item.slug === slug);
  if (!cabin) notFound();
  return cabin;
}

export function generateStaticParams() {
  return cabins.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/cabins/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const cabin = getCabin((await params).slug);
  const title = `${cabin.name} | Ptich&Co`;
  const description = cabin.description.join(" ");
  const url = `/cabins/${cabin.slug}`;
  // Preserve the root file-based Open Graph image, as the catalogue does.
  const { openGraph } = await parent;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...openGraph, title, description, url },
    // Detail pages remain drafts until their individual layouts are approved.
    robots: { index: false, follow: true },
  };
}

export default async function CabinPage({ params }: PageProps<"/cabins/[slug]">) {
  // Check existence before rendering the shell so unknown slugs return 404.
  const cabin = getCabin((await params).slug);

  return (
    <SiteShell>
      <section aria-labelledby="cabin-heading" className="bg-[#f7f5f0] py-(--space-section) text-center text-[#222]">
        <Container className="max-w-[90rem]">
          <h1 id="cabin-heading" className="text-heading-1">{cabin.name}</h1>
          <p className="text-body mt-(--space-small)">{cabin.subtitle}</p>
        </Container>
      </section>
      <Amenities />
      <div id="booking">
        <Booking />
      </div>
    </SiteShell>
  );
}
