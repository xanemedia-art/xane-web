import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import MediaShell from "@/components/media/MediaShell";
import Reveal from "@/components/Reveal";
import { CloseCta } from "@/components/copy/Blocks";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";
import { portfolio } from "@/content/sitemap";
import { site } from "@/lib/site";

const c = mediaPages.about;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/about" } };

export default function Page() {
  const [companies, where] = c.sections ?? [];
  return (
    <MediaShell
      eyebrow={c.eyebrow}
      title={c.h1}
      intro={c.sub}
      aside={
        <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-line">
          <Image src="/images/founder.jpg" alt="Portrait placeholder for Shalimar Sharma, founder of Xane Media" fill priority sizes="380px" className="object-cover" />
        </div>
      }
    >
      {companies && (
        <section className="border-t border-line py-16 sm:py-20">
          <h2 className="max-w-3xl text-balance font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.08]">{companies.heading}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel">{companies.body}</p>
          <p className="mt-4 text-steel">Founded by <span className="text-paper">Shalimar Sharma</span>.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="glass h-full rounded-3xl p-8">
                <p className="font-display text-2xl font-semibold">Xane Media</p>
                <p className="mt-3 text-steel">Websites, CRMs, databases, apps, automation, search, ads, social media and brand production.</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <a href={site.experiencesUrl} className="group relative block h-full overflow-hidden rounded-3xl border border-line">
                <Image src={portfolio[0].image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover opacity-40 transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="relative p-8">
                  <p className="flex items-center gap-2 font-display text-2xl font-semibold">Xane Experiences <ArrowUpRight className="size-5" aria-hidden="true" /></p>
                  <p className="mt-3 text-paper/85">Marketing, bookings and management for hotels, resorts and restaurants in Himachal.</p>
                </div>
              </a>
            </Reveal>
          </div>
        </section>
      )}

      <section className="grid gap-10 border-t border-line py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.08]">{where?.heading ?? "Where to find us"}</h2>
          <ul className="mt-8 grid gap-4 text-lg">
            <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-signal" aria-hidden="true" />
              <a href={site.mapsUrl} className="underline-offset-4 hover:underline">{site.address.street}, {site.address.city}, {site.address.region} {site.address.postal}</a></li>
            <li className="flex gap-3"><Clock className="mt-1 size-5 shrink-0 text-signal" aria-hidden="true" />Open 24 hours, visits by appointment</li>
          </ul>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {portfolio.slice(0, 6).map((p) => (
            <div key={p.slug} className="relative aspect-square overflow-hidden rounded-2xl border border-line">
              <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <CloseCta tone="media" href="/quote" label={mediaHome.primary} heading={mediaHome.close.heading} body={mediaHome.close.body} />
    </MediaShell>
  );
}
