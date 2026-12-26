import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { MediaFooter } from "@/components/media/MediaShell";
import { Container, PrimaryButton, RedEnd } from "@/components/media/Kit";
import { ServiceScreen } from "@/components/media/Screens";
import { groupMeta } from "@/content/media-groups";
import { grouped, mediaServiceGroups, mediaServices } from "@/content/sitemap";
import { mediaHome, mediaPages } from "@/content/copy/media-pages";

const c = mediaPages.services;
export const metadata: Metadata = { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: "/services" } };

export default function Page() {
  const groups = grouped(mediaServices, mediaServiceGroups);
  return (
    <>
      <Header />
      <main>
        <section className="pb-16 pt-36 sm:pt-44">
          <Container>
            <h1 className="rise max-w-4xl text-balance font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-[1.02] tracking-[-0.025em]">{c.h1}</h1>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-steel" style={{ animationDelay: "0.1s" }}>{c.sub}</p>
            <nav aria-label="Service groups" className="rise mt-10 flex flex-wrap gap-2" style={{ animationDelay: "0.15s" }}>
              {groups.map((g) => (
                <a key={g.label} href={`#${g.label.toLowerCase()}`} className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-paper/90 hover:border-paper/40">
                  {g.label} <span className="ml-2 tabular-nums text-steel">{g.items.length}</span>
                </a>
              ))}
            </nav>
          </Container>
        </section>

        {groups.map((g, gi) => {
          const m = groupMeta[g.label];
          return (
            <section key={g.label} id={g.label.toLowerCase()} aria-labelledby={`${g.label}-h`} className={`scroll-mt-24 border-t border-line py-20 sm:py-28 ${gi % 2 ? "bg-graphite/50" : ""}`}>
              <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                <Reveal>
                  <h2 id={`${g.label}-h`} className="font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold">{g.label}</h2>
                  <p className="mt-4 max-w-sm text-lg leading-relaxed text-steel">{m.line}</p>
                  <div className="mt-8">
                    <ServiceScreen kind={m.screen} />
                  </div>
                </Reveal>
                <ul className="divide-y divide-line self-start border-y border-line">
                  {g.items.map((s, i) => (
                    <li key={s.slug}>
                      <Reveal delay={i * 0.05}>
                        <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 py-7">
                          <span>
                            <span className="block font-display text-xl font-semibold transition-colors group-hover:text-signal sm:text-2xl">{s.title}</span>
                            <span className="mt-1.5 block text-steel">{s.summary}</span>
                          </span>
                          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,border-color,transform] group-hover:translate-x-1 group-hover:border-signal group-hover:bg-signal">→</span>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </Container>
            </section>
          );
        })}

        <section className="relative overflow-hidden border-t border-line py-28 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_85%_at_50%_118%,rgb(255_46_46/0.34),transparent_72%)]" />
          <Container className="relative">
            <h2 className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.5vw,3.6rem)] font-extrabold leading-[1.05]"><RedEnd>{mediaHome.close.heading}</RedEnd></h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-steel">{mediaHome.close.body}</p>
            <div className="mt-10 flex justify-center"><PrimaryButton href="/quote" large>{mediaHome.primary}</PrimaryButton></div>
          </Container>
        </section>
      </main>
      <MediaFooter />
    </>
  );
}
