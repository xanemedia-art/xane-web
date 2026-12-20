import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import MediaShell from "@/components/media/MediaShell";
import { Mock } from "@/components/media/Mocks";
import { CloseCta, Related, Section } from "@/components/copy/Blocks";
import { find, mediaLocations, mediaServices } from "@/content/sitemap";
import { mediaHome, mediaLocationCopy } from "@/content/copy/media-pages";
import { locationVisual } from "@/content/media-visuals";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(mediaLocationCopy).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = mediaLocationCopy[slug];
  const label = mediaLocations.find((l) => l.slug === slug)?.title ?? slug;
  return c
    ? {
        title: c.h1,
        description: c.metaDescription,
        keywords: [
          `website development ${label}`,
          `CRM development ${label}`,
          `WhatsApp automation ${label}`,
          `social media marketing ${label}`,
          `brand shoot ${label}`,
          `local SEO ${label}`,
          `Xane Media ${label}`,
        ],
        openGraph: {
          title: `${c.h1} | Xane Media`,
          description: c.metaDescription,
          url: `/locations/${slug}`,
          type: "website",
        },
        alternates: { canonical: `/locations/${slug}` },
      }
    : {};
}

export default async function Page({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const c = mediaLocationCopy[slug];
  const v = locationVisual[slug];
  if (!c || !v) notFound();
  const others = mediaLocations.filter((l) => l.slug !== slug);
  const label = mediaLocations.find((l) => l.slug === slug)?.title ?? slug;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: `${site.name} — ${label}`,
        url: `${site.url}/locations/${slug}`,
        telephone: site.phone,
        email: site.email,
        areaServed: label,
        description: c.metaDescription,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postal,
          addressCountry: site.address.country,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${site.url}/locations` },
          { "@type": "ListItem", position: 3, name: label, item: `${site.url}/locations/${slug}` },
        ],
      },
    ],
  };
  return (
    <MediaShell eyebrow="Locations" crumbHref="/locations" title={c.h1} intro={c.sub} aside={<Mock kind={v.mock} image={v.image} alt={v.alt} />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Section tone="media" heading="Working in this area" body={c.body}>
        <a href={site.mapsUrl} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm hover:border-paper/40">
          <MapPin className="size-4 text-signal" aria-hidden="true" />
          Our office: {site.address.street}, {site.address.city}
        </a>
      </Section>
      <Section tone="media" heading="Services asked for most">
        <Related tone="media" items={["web-development", "crm-development", "seo-google-business-profile"].map((s) => find(mediaServices, s)).filter((e) => e !== undefined)} base="/services" />
      </Section>
      <Section tone="media" heading="Other places we work">
        <Related tone="media" items={others.slice(0, 3)} base="/locations" />
      </Section>
      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
