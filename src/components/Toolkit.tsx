import { certifications, hardSkills, softSkills } from "../lib/data";
import { MaskLine, Reveal } from "./motion-bits";

export function Toolkit() {
  return (
    <section id="skills" className="relative bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="label flex items-center gap-3 text-paper/45">
                <span className="h-px w-8 bg-ember" />
                06 — The toolkit
              </span>
            </Reveal>
            <h2 className="display-tight mt-6 text-[clamp(2.4rem,6.4vw,5.4rem)]">
              <MaskLine>Skills behind</MaskLine>
              <MaskLine delay={0.08} className="italic text-paper/45">
                the feed.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-paper/65">
              The technical side gets the work made. The human side gets the work
              liked, approved, and shipped on time.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="label mb-5 flex items-center justify-between border-b border-paper/15 pb-3 text-paper/45">
              Hard skills <span className="text-ember">01</span>
            </p>
            <ul className="flex flex-wrap gap-2">
              {hardSkills.map((s, i) => (
                <Reveal key={s} delay={i * 0.03}>
                  <li className="group cursor-default overflow-hidden rounded-full border border-paper/20">
                    <span className="relative block overflow-hidden px-4 py-2.5 text-[13px]">
                      <span className="relative z-10 transition-colors duration-400 group-hover:text-ink">
                        {s}
                      </span>
                      <span className="absolute inset-0 z-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-5 flex items-center justify-between border-b border-paper/15 pb-3 text-paper/45">
              Soft skills <span className="text-ember">02</span>
            </p>
            <ul className="flex flex-wrap gap-2">
              {softSkills.map((s, i) => (
                <Reveal key={s} delay={i * 0.03}>
                  <li className="group cursor-default overflow-hidden rounded-full border border-paper/20">
                    <span className="relative block overflow-hidden px-4 py-2.5 text-[13px]">
                      <span className="relative z-10 transition-colors duration-400 group-hover:text-ink">
                        {s}
                      </span>
                      <span className="absolute inset-0 z-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <p className="label mb-4 text-paper/45">Certified in</p>
          <ul className="grid gap-px overflow-hidden rounded-md bg-paper/10 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <li
                key={c.title}
                className="group flex items-baseline justify-between gap-4 bg-ink px-4 py-5 transition-colors duration-400 hover:bg-paper/5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="label text-[9px] text-paper/35">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[1.15rem] leading-tight">
                    {c.title}
                  </span>
                </span>
                <span className="label shrink-0 text-[9px] text-paper/40 transition-colors group-hover:text-ember">
                  {c.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
