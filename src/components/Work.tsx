import { caseStudies, type CaseStudy } from "../lib/data";
import { Counter, MaskLine, Reveal } from "./motion-bits";

const theme: Record<
  CaseStudy["theme"],
  { bg: string; muted: string; line: string; chip: string }
> = {
  ink: {
    bg: "bg-ink text-paper",
    muted: "text-paper/65",
    line: "border-paper/15",
    chip: "border-paper/25 text-paper/70",
  },
  blush: {
    bg: "bg-[#e6cec4] text-ink",
    muted: "text-ink/65",
    line: "border-ink/15",
    chip: "border-ink/25 text-ink/70",
  },
  moss: {
    bg: "bg-moss text-paper",
    muted: "text-paper/65",
    line: "border-paper/15",
    chip: "border-paper/25 text-paper/70",
  },
};

function CaseCard({ cs }: { cs: CaseStudy }) {
  const t = theme[cs.theme];

  return (
    <article
      className={`relative lg:sticky lg:top-0 ${t.bg} rounded-t-[1.75rem] px-5 pb-8 pt-10 md:rounded-t-[2.5rem] md:px-10 md:pb-10 md:pt-12`}
    >
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="flex items-center justify-between border-b pb-4 text-[11px] uppercase tracking-[0.18em]">
          <span className="flex items-center gap-3">
            <span className="text-ember">Case {cs.index}</span>
            <span className={t.muted}>{cs.sector}</span>
          </span>
          <span className={`hidden sm:inline ${t.muted}`}>Deep dive</span>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* left: brand + image */}
          <div className="lg:col-span-5">
            <h3 className="display-tight text-[clamp(2.6rem,5.6vw,4.6rem)]">
              {cs.brand}
            </h3>
            <p className={`mt-3 max-w-sm text-[14px] leading-relaxed ${t.muted}`}>
              {cs.summary}
            </p>

            <div className="group mt-6 max-h-[300px] overflow-hidden rounded-md">
              <img
                src={cs.image}
                alt={cs.imageAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
            </div>
          </div>

          {/* right: story */}
          <div className={`grid gap-7 md:grid-cols-2 lg:col-span-7 lg:gap-8`}>
            <div className="md:col-span-2">
              <p className={`label mb-2 ${t.muted}`}>The challenge</p>
              <p className="text-[14.5px] leading-relaxed">{cs.challenge}</p>
            </div>

            <div>
              <p className={`label mb-3 ${t.muted}`}>The strategy</p>
              <ul className="space-y-2.5">
                {cs.strategy.map((s) => (
                  <li key={s} className="flex gap-3 text-[14px] leading-snug">
                    <span className="mt-[3px] text-ember">&#10022;</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={`label mb-3 ${t.muted}`}>The result</p>
              <ul className="space-y-2.5">
                {cs.result.map((r) => (
                  <li key={r} className="flex gap-3 text-[14px] leading-snug">
                    <span className="mt-[3px] text-ember">&#8594;</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* metrics */}
        <div className={`mt-8 grid grid-cols-2 border-t md:grid-cols-4 ${t.line}`}>
          {cs.metrics.map((m) => (
            <div
              key={m.label}
              className={`px-0 py-5 md:px-5 md:first:pl-0 [&:nth-child(odd)]:pr-4 md:[&:nth-child(odd)]:pr-5`}
            >
              <p className="flex items-baseline gap-0.5 font-display text-[clamp(2rem,3.6vw,3rem)] leading-none">
                <span className="text-ember">+</span>
                <Counter value={m.value} suffix={m.suffix} />
              </p>
              <p className={`label mt-2 text-[9.5px] ${t.muted}`}>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="relative bg-paper pt-20 md:pt-28">
      <div className="mx-auto max-w-[1500px] px-5 pb-14 md:px-10 md:pb-20">
        <Reveal>
          <span className="label flex items-center gap-3 text-ink/50">
            <span className="h-px w-8 bg-ember" />
            02 — Selected work
          </span>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display-tight lg:col-span-8 text-[clamp(2.6rem,7vw,6rem)]">
            <MaskLine>Three brands.</MaskLine>
            <MaskLine delay={0.08} className="italic text-ink/45">
              Three different stories.
            </MaskLine>
          </h2>
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-ink/70">
              Every account had the same job: sell more. I started somewhere
              else — with the reason a person would care. Scroll through the
              cases.
            </p>
            <p className="mt-6 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-none">
              163.4K<span className="text-ember">+</span>{" "}
              <span className="text-[0.5em] uppercase tracking-[0.14em] text-ink/50">
                impressions across three accounts
              </span>
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative">
        {caseStudies.map((cs) => (
          <CaseCard key={cs.brand} cs={cs} />
        ))}
      </div>
    </section>
  );
}
