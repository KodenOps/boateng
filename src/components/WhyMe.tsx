import { reasons } from "../lib/data";
import { MaskLine, Reveal } from "./motion-bits";

export function WhyMe() {
  return (
    <section className="relative overflow-hidden bg-ember px-5 py-20 text-ink md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="label flex items-center gap-3 text-ink/60">
                <span className="h-px w-8 bg-ink" />
                07 — Why me
              </span>
            </Reveal>
            <h2 className="display-tight mt-6 text-[clamp(2.2rem,5.6vw,4.6rem)]">
              <MaskLine>You are not hiring</MaskLine>
              <MaskLine delay={0.07}>a social media manager.</MaskLine>
              <MaskLine delay={0.14} className="italic">
                You are gaining a partner.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:self-end">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-ink/75">
              When you work with me, I am invested in how your brand does — not
              only in how the post looks. That means asking better questions and
              pushing for the idea that actually fits.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-ink/25 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="group h-full bg-ember p-6 transition-colors duration-500 hover:bg-ink hover:text-paper md:p-8">
                <div className="flex items-start justify-between">
                  <span className="label text-[9.5px] opacity-60">
                    0{i + 1}
                  </span>
                  <span className="text-lg leading-none opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:text-ember">
                    &#10022;
                  </span>
                </div>
                <h3 className="mt-10 font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">
                  {r.title}
                </h3>
                <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed opacity-80">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
