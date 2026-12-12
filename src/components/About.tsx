import { MaskLine, Parallax, Reveal } from "./motion-bits";
import { experience } from "../lib/data";

export function About() {
  return (
    <section id="about" className="relative px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="label flex items-center gap-3 text-ink/50">
                <span className="h-px w-8 bg-ember" />
                01 — About
              </span>
            </Reveal>
            <Parallax distance={18} className="mt-8">
              <p className="display-tight text-[clamp(4rem,9vw,7rem)] italic text-ink/15">
                Mary
              </p>
            </Parallax>
          </div>
        </div>

        <div className="lg:col-span-8">
          <h2 className="display-tight text-[clamp(2.2rem,5.4vw,4.3rem)]">
            <MaskLine>Hi, I&apos;m Mary.</MaskLine>
            <MaskLine delay={0.08} className="italic text-ink/45">
              A social media creative
            </MaskLine>
            <MaskLine delay={0.16}>&amp; editor in West Africa.</MaskLine>
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
            <Reveal>
              <p className="text-[15px] leading-relaxed text-ink/75">
                I build the kind of online presence that feels like a person, not
                a billboard. My work starts with a question: what is this brand
                really asking people to feel? Then I find the format, the words
                and the edit that carry that feeling.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-relaxed text-ink/75">
                From content calendars to captions to the final cut, I stay close
                to the details. I have managed pages for tech retail, hospitality
                and creative brands, and each one taught me the same lesson:
                consistency earns attention, story earns loyalty.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <blockquote className="mt-12 border-l border-ember pl-6 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug">
              &ldquo;I don&apos;t just post content. I build the reason people
              stop, look, and come back.&rdquo;
            </blockquote>
          </Reveal>

          {/* experience */}
          <div className="mt-14">
            <Reveal>
              <p className="label mb-4 text-ink/50">Where I&apos;ve worked</p>
            </Reveal>
            <ul>
              {experience.map((job, i) => (
                <Reveal key={job.place} delay={i * 0.06}>
                  <li className="group relative overflow-hidden border-t border-ink/15 last:border-b">
                    <div className="relative z-10 flex flex-col gap-1 py-5 transition-colors duration-400 group-hover:text-paper sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <span className="font-display text-[1.35rem] leading-tight sm:text-[1.55rem]">
                        {job.role}
                      </span>
                      <span className="flex items-baseline gap-3 text-[13px] text-ink/55 transition-colors duration-400 group-hover:text-paper/70">
                        <span className="text-ink/80 transition-colors duration-400 group-hover:text-paper">
                          {job.place}
                        </span>
                        <span className="label text-[9px]">{job.city}</span>
                      </span>
                    </div>
                    <span className="absolute inset-0 z-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                    <span className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 text-ember opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                      &#8599;
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
