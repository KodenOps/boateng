import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "../lib/data";
import { MaskLine, Reveal } from "./motion-bits";

export function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="relative bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="label flex items-center gap-3 text-ink/50">
                <span className="h-px w-8 bg-ember" />
                05 — Services
              </span>
            </Reveal>
            <h2 className="display-tight mt-6 text-[clamp(2.4rem,6.4vw,5.4rem)]">
              <MaskLine>What I can</MaskLine>
              <MaskLine delay={0.08} className="italic text-ink/45">
                take off your plate.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-ink/70">
              Pick one service or hand over the whole page. Either way, you get a
              plan you can see, content you can post, and numbers you can read.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-ink/15">
          {services.map((s, i) => {
            const open = active === i;
            return (
              <Reveal key={s.title} delay={i * 0.04}>
                <li
                  className="border-b border-ink/15"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                >
                  <button
                    className="group flex w-full items-baseline gap-4 py-5 text-left md:gap-8 md:py-6"
                    onClick={() => setActive(open ? null : i)}
                    aria-expanded={open}
                  >
                    <span className="label w-6 shrink-0 text-[9.5px] text-ink/40">
                      0{i + 1}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-display text-[clamp(1.7rem,4vw,3rem)] leading-tight transition-all duration-500 ${
                          open ? "text-ember" : "text-ink"
                        }`}
                      >
                        {s.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.span
                            className="block overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <span className="flex flex-col gap-4 pb-1 pt-3 md:flex-row md:items-start md:justify-between">
                              <span className="max-w-md text-[14px] leading-relaxed text-ink/70">
                                {s.blurb}
                              </span>
                              <span className="flex flex-wrap gap-2 md:max-w-sm md:justify-end">
                                {s.items.map((item) => (
                                  <span
                                    key={item}
                                    className="rounded-full border border-ink/20 px-3 py-1 text-[11px] text-ink/65"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </span>
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span
                      className={`text-xl leading-none transition-transform duration-500 ${
                        open ? "rotate-45 text-ember" : "text-ink/40"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </li>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[13px] text-ink/55">
            Not sure what you need? Start with a short call.
          </p>
          <a
            href="#contact"
            className="label group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-ink transition-colors hover:border-ember hover:text-ember"
          >
            Book a call
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &#8594;
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
