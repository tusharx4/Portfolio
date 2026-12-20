import { ArrowUpRight } from "lucide-react";
import blissboxShot from "@/assets/blissbox.jpg";
import glowShot from "@/assets/glowbynusu.jpg";
import { SectionHeader, SectionShell } from "@/components/ui";
import { useSectionReveal, useSpotlight, TONE_RGB } from "@/lib/motion";

const SAMPLES = [
  {
    kind: "Live storefront",
    name: "BlissBox Store",
    shot: blissboxShot,
    blurb:
      "Cosmetics, jewellery and gift shop — customer storefront with COD checkout, colour variants, discounts and flash sales.",
    href: "https://blissbox-shop.vercel.app",
    cta: "Visit the store",
    wash: "linear-gradient(150deg, rgba(255,255,255,0.62), rgba(255,237,213,0.55) 42%, rgba(254,215,170,0.62) 72%, rgba(253,224,71,0.42))", blob: "#f97316", blob2: "#fbbf24",
    accent: "red" as const,
  },
  {
    kind: "Live storefront",
    name: "Glow by Nusu",
    shot: glowShot,
    blurb:
      "A separate jewellery and cosmetics store — its own site and admin, COD checkout and website order tracking.",
    href: "https://www.glowbynusu.com",
    cta: "Visit the store",
    wash: "linear-gradient(150deg, rgba(255,255,255,0.62), rgba(252,231,243,0.55) 40%, rgba(249,168,212,0.58) 72%, rgba(167,243,208,0.45))", blob: "#ec4899", blob2: "#a78bfa",
    accent: "yellow" as const,
  },
  {
    kind: "Campaign graphics",
    name: "Web3 Campaigns",
    shot: null,
    blurb:
      "Visual assets and campaign content for Web3 projects including Zama, Base, Bitget Wallet and Billions Network.",
    href: null,
    cta: null,
    wash: "linear-gradient(150deg, rgba(255,255,255,0.62), rgba(219,234,254,0.58) 45%, rgba(147,197,253,0.62) 78%, rgba(125,211,252,0.45))", blob: "#2563eb", blob2: "#38bdf8",
    accent: "blue" as const,
  },
  {
    kind: "X content",
    name: "2.2k+ on X",
    shot: null,
    blurb:
      "Organic audience built with visual content strategy — posts, threads and community replies as @tushar_087.",
    href: "https://x.com/tushar_087",
    cta: "See the profile",
    wash: "linear-gradient(150deg, rgba(255,255,255,0.62), rgba(220,252,231,0.55) 42%, rgba(134,239,172,0.62) 75%, rgba(163,230,53,0.42))", blob: "#16a34a", blob2: "#a3e635",
    accent: "green" as const,
  },
];

export default function WorkSamples() {
  const reveal = useSectionReveal<HTMLElement>(0.05);
  const spot = useSpotlight<HTMLElement>(4);

  return (
    <section
      id="work"
      ref={(node) => {
        reveal.current = node;
        spot.current = node;
      }}
      className="relative py-24 sm:py-28"
    >
      <SectionShell>
        <SectionHeader
          index="05 / 08"
          kicker="Work samples"
          tone="green"
          title={
            <>
              Work people can <span className="text-ggreen">see</span>,
              <br className="hidden md:block" /> not just read about.
            </>
          }
          lead="Live stores, campaign graphics and X content — the actual work, one click away."
        />

        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6">
          {SAMPLES.map((s) => (
            <article
              key={s.name}
              data-reveal
              style={{
                ["--tint" as string]: TONE_RGB[s.accent],
                background: s.wash,
                backdropFilter: "blur(22px) saturate(190%)",
                WebkitBackdropFilter: "blur(22px) saturate(190%)",
                border: "1px solid rgba(255,255,255,0.65)",
                boxShadow: "0 18px 44px rgba(15,23,42,0.12), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -18px 34px rgba(255,255,255,0.28)",
              }}
              className="group relative flex flex-col overflow-hidden rounded-[28px] p-6 text-slate-900 sm:p-7"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              <span aria-hidden className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full opacity-55 blur-3xl" style={{ background: s.blob }} />
              <span aria-hidden className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full opacity-45 blur-3xl" style={{ background: s.blob2 }} />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/45 via-white/10 to-transparent" />
              <span className="relative flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-600">
                {s.kind}
              </span>
              {s.shot && (
                <span className="relative mt-5 block overflow-hidden rounded-2xl border border-white/70 shadow-[0_16px_36px_rgba(15,23,42,0.16)]">
                  <img src={s.shot} alt={`${s.name} homepage`} className="aspect-[16/9] w-full object-cover object-top" loading="lazy" />
                </span>
              )}
              <h3 className="relative mt-7 font-display text-[1.55rem] leading-tight font-bold">{s.name}</h3>
              <p className="relative mt-2 max-w-md text-[0.9rem] leading-relaxed text-slate-600">{s.blurb}</p>
              {s.href && s.cta && (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/l relative mt-6 inline-flex w-fit items-center gap-1.5 text-[0.85rem] font-semibold text-slate-900"
                >
                  <span className="underline-grow">{s.cta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
