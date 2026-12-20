import { ArrowUpRight } from "lucide-react";
import { builtProjects } from "@/data/cv";
import { SectionHeader, SectionShell, Tag } from "@/components/ui";
import { useSectionReveal, useSpotlight, TONE, TONE_RGB } from "@/lib/motion";

export default function BuiltProjects() {
  const reveal = useSectionReveal<HTMLElement>(0.05);
  const spot = useSpotlight<HTMLElement>(4);

  return (
    <section
      id="built"
      ref={(node) => {
        reveal.current = node;
        spot.current = node;
      }}
      className="relative py-24 sm:py-28"
    >
      <SectionShell>
        <SectionHeader
          index="04 / 08"
          kicker="Projects"
          tone="red"
          title={
            <>
              Products I&apos;ve <span className="text-gred">built and shipped</span>.
            </>
          }
          lead="Real online shops and platforms — each with its own customer storefront and admin, live today."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {builtProjects.map((p) => (
            <article
              key={p.name}
              data-reveal
              style={{ ["--tint" as string]: TONE_RGB[p.accent] }}
              className="lift spot glass group relative flex flex-col overflow-hidden rounded-[26px] p-6"
            >
              <span
                aria-hidden
                className="absolute inset-x-6 -top-px h-px opacity-60"
                style={{ background: `linear-gradient(90deg, transparent, ${TONE[p.accent]}, transparent)` }}
              />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">{p.kind}</span>
              <h3 className="mt-3 font-display text-[1.7rem] leading-none font-bold text-ink">{p.name}</h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">{p.blurb}</p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-gray-500">{p.detail}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <Tag key={t} tone={p.accent}>
                    {t}
                  </Tag>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3 pt-6">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/l inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-ink"
                >
                  <span className="underline-grow">Visit live site</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
