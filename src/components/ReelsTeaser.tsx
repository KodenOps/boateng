import { reels } from "../lib/reels";
import { navigate } from "../lib/router";
import { MaskLine, Reveal } from "./motion-bits";

const preview = [reels[0], reels[3], reels[6]];

export function ReelsTeaser() {
  return (
    <section id="reels" className="relative overflow-hidden bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="label flex items-center gap-3 text-paper/45">
                <span className="h-px w-8 bg-ember" />
                04 — Reels
              </span>
            </Reveal>
            <h2 className="display-tight mt-6 text-[clamp(2.4rem,6.4vw,5.4rem)]">
              <MaskLine>The work,</MaskLine>
              <MaskLine delay={0.08} className="italic text-paper/45">
                in motion.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-paper/65">
              Seven edits in a full-screen player. Swipe up like a feed — no
              captions to skim, no thumbnails to guess.
            </p>
            <button
              onClick={() => navigate("/reels")}
              className="group relative mt-7 inline-flex items-center gap-3 overflow-hidden rounded-full bg-paper px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              <span className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-ink">
                Open the reel player
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  &#8599;
                </span>
              </span>
              <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 md:gap-4">
          {preview.map((reel, i) => (
            <Reveal key={reel.id} delay={i * 0.08}>
              <button
                onClick={() => navigate("/reels")}
                className={`group relative block w-full overflow-hidden rounded-md border border-paper/15 text-left ${
                  i === 1 ? "mt-0 md:-mt-8" : ""
                }`}
                aria-label={`Open reels: ${reel.title}`}
              >
                <div className="aspect-[9/16] w-full overflow-hidden">
                  <img
                    src={reel.poster}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-paper/50 bg-black/20 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-ember group-hover:bg-ember">
                    <span className="ml-0.5 block h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-paper transition-colors group-hover:border-l-ink" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="label text-[8px] text-paper/60">{reel.format}</p>
                  <p className="mt-1 font-display text-[clamp(0.85rem,1.6vw,1.05rem)] leading-tight">
                    {reel.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="text-[12px] text-paper/40">
            Sound is off by default. Use the sound button in the player.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
