import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Magnetic } from "./interactive";
import { MaskLine } from "./motion-bits";
import mary from "../assets/mary.webp";

const words = ["ignore.", "scroll past.", "forget."];
const EASE = [0.16, 1, 0.3, 1] as const;

function RotatingWord() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden>
        scroll past.
      </span>
      <span className="absolute inset-0 flex items-center">
        <AnimatePresence initial={false}>
          <motion.span
            key={words[i]}
            className="absolute left-0 whitespace-nowrap italic text-ember"
            initial={{ y: "75%", opacity: 0, rotate: 2 }}
            animate={{ y: "0%", opacity: 1, rotate: 0 }}
            exit={{ y: "-75%", opacity: 0, rotate: -2 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

function Seal() {
  return (
    <div className="relative h-[132px] w-[132px] shrink-0">
      <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
        <defs>
          <path
            id="seal-circle"
            d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
          />
        </defs>
        <text className="fill-ink text-[13px] uppercase" letterSpacing="4.4">
          <textPath href="#seal-circle" startOffset="0%">
            Mary Boateng · Social Media Creative · Editor ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-2xl italic text-ember">mb</span>
      </div>
    </div>
  );
}

export function Hero({ email }: { email: string }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-24 md:px-10 md:pb-10 md:pt-28"
    >
      {/* top meta strip */}
      <motion.div
        className="md:flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4  hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.15 }}
      >
        <span className="label text-ink/55 ">
          Portfolio — Selected work &amp; stories
        </span>
        <span className="label flex items-center gap-2 text-ink/55">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember" />
          </span>
          Open for projects · West Africa
        </span>
      </motion.div>

      <div className="grid flex-1 items-end gap-10 md:pt-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <MaskLine className="label text-ink/60">Social media creative</MaskLine>

          <h1 className="display-tight mt-5 text-[clamp(3.1rem,10.5vw,9.2rem)]">
            <MaskLine delay={0.05}>I make brands</MaskLine>
            <MaskLine delay={0.14}>
              impossible to
              <span className="ml-[0.18em] inline-block align-baseline">
                <RotatingWord />
              </span>
            </MaskLine>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink/70 md:text-base"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          >
            I help brands show up online consistently and connect with their
            audience through strategic content and storytelling. Strategy,
            design, edits — and the reason people stop to watch.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72, ease: EASE }}
          >
            <Magnetic>
              <a
                href={`mailto:${email}`}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-4 text-[11px] uppercase tracking-[0.18em] text-paper"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                  Let&apos;s work together
                </span>
                <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-ink">
                  &#8599;
                </span>
                <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              </a>
            </Magnetic>
            <a
              href="#work"
              className="label inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-ink/75 transition-colors hover:border-ink hover:text-ink"
            >
              See the work
              <span className="text-ember">&#8595;</span>
            </a>
          </motion.div>
        </div>

        {/* portrait-card */}
        <motion.div
          className="relative lg:col-span-4 lg:pb-2"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <div className="flex items-end justify-between gap-4">
            <p className="label max-w-[9rem] leading-relaxed text-ink/50">
              Every frame tells a story
            </p>
            <Seal />
          </div>

          <div className="group relative mt-4 rotate-[-3deg] bg-paper p-2 shadow-[0_18px_40px_-24px_rgba(20,17,14,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(125%_95%_at_50%_10%,#f7f0e4_0%,#e8dac4_60%,#cfbfa7_100%)] px-4 pt-5">
              <img
                src={mary}
                alt="Portrait of Mary Boateng"
                className="h-full w-full object-contain object-bottom transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] [filter:sepia(0.18)_saturate(1.06)_contrast(1.03)_brightness(1.02)]"
              />
              <span className="pointer-events-none absolute inset-0 bg-clay/15 mix-blend-multiply" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-ink/12 to-transparent" />
            </div>
            <div className="flex items-center justify-between px-1 pb-1 pt-2">
              <span className="label text-ink/55">Mary Boateng</span>
              <span className="label text-ember">Social media creative</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-10 flex items-center justify-between border-t border-ink/15 pt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <span className="label hidden text-ink/45 sm:inline">
          Strategy · Story · Edits
        </span>
        <a href="#about" className="label flex items-center gap-2 text-ink/55">
          Scroll to read
          <span className="bob inline-block text-ember">&#8595;</span>
        </a>
        <span className="label text-ink/45">Est. stories</span>
      </motion.div>
    </section>
  );
}
