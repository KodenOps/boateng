import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { reels } from "../lib/reels";
import { navigate } from "../lib/router";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ReelsPage() {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  /* which slide is on screen */
  useEffect(() => {
    const nodes = slides.current.filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            setActive(idx);
            setPaused(false);
          }
        });
      },
      { threshold: [0.6], root: scroller.current },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  /* play only the active clip */
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !paused) {
        v.currentTime = 0;
        void v.play().catch(() => undefined);
      } else {
        v.pause();
      }
    });
  }, [active, paused]);

  /* keep the sound choice on every clip */
  useEffect(() => {
    videos.current.forEach((v) => {
      if (v) v.muted = muted;
    });
  }, [muted, active]);

  const goTo = (i: number) => {
    const node = slides.current[i];
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goTo(Math.min(active + 1, reels.length - 1));
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goTo(Math.max(active - 1, 0));
      }
      if (e.key === "Escape") navigate("/");
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const back = () => navigate("/");
  const current = reels[active];

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-ink text-paper">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <img
          src={current.poster}
          alt=""
          className="h-full w-full scale-110 object-cover blur-3xl"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-ink/70" />

      {/* top bar */}
      <header className="relative z-30 flex items-center justify-between px-5 py-4 md:px-8">
        <button
          onClick={back}
          className="group flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-paper/70 transition-colors hover:text-paper"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            &#8592;
          </span>
          Portfolio
        </button>
        <span className="label hidden text-paper/40 md:block">
          Reel player — {String(active + 1).padStart(2, "0")} /{" "}
          {String(reels.length).padStart(2, "0")}
        </span>
        <button
          onClick={() => setMuted((m) => !m)}
          className="flex items-center gap-2 rounded-full border border-paper/25 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-paper/80 transition-colors hover:border-ember hover:text-ember"
          aria-label={muted ? "Turn sound on" : "Mute sound"}
        >
          {muted ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path d="m22 9-6 6M16 9l6 6" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          )}
          {muted ? "Sound off" : "Sound on"}
        </button>
      </header>

      {/* stage */}
      <div className="relative z-20 flex min-h-0 flex-1 items-stretch justify-center md:gap-10 md:px-8 md:pb-6">
        {/* desktop side copy */}
        <aside className="hidden w-56 shrink-0 flex-col justify-center lg:flex">
          <p className="label text-paper/35">Selected reel</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <h2 className="mt-3 font-display text-2xl leading-tight">
                {current.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/55">
                {current.note}
              </p>
            </motion.div>
          </AnimatePresence>

          <ul className="mt-8 space-y-1.5">
            {reels.map((r, i) => (
              <li key={r.id}>
                <button
                  onClick={() => goTo(i)}
                  className={`flex w-full items-baseline gap-2 text-left text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    i === active
                      ? "text-ember"
                      : "text-paper/35 hover:text-paper/70"
                  }`}
                >
                  <span className="w-5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{r.format}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-paper/30">
            Swipe or use &#8593; &#8595;
          </p>
        </aside>

        {/* the reel frame */}
        <div className="relative h-full w-full overflow-hidden bg-black md:h-full md:max-h-[min(88svh,880px)] md:w-[min(420px,38vw)] md:rounded-[26px] md:border md:border-paper/15 md:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
          <div
            ref={scroller}
            className="h-full w-full snap-y snap-mandatory overflow-y-scroll overscroll-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reels.map((reel, i) => (
              <section
                key={reel.id}
                data-index={i}
                ref={(node) => {
                  slides.current[i] = node;
                }}
                className="relative h-full w-full shrink-0 snap-start snap-always overflow-hidden"
              >
                <video
                  ref={(node) => {
                    videos.current[i] = node;
                  }}
                  src={reel.video}
                  poster={reel.poster}
                  playsInline
                  loop
                  muted={muted}
                  preload={i < 2 ? "auto" : "metadata"}
                  className="absolute inset-0 h-full w-full object-cover"
                  onClick={() => i === active && setPaused((p) => !p)}
                  onTimeUpdate={(e) => {
                    if (i !== active) return;
                    const v = e.currentTarget;
                    if (v.duration > 0)
                      setProgress((v.currentTime / v.duration) * 100);
                  }}
                />

                {/* readability scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />

                {/* tap target for pause */}
                <button
                  className="absolute inset-0 z-10 flex items-center justify-center"
                  onClick={() => i === active && setPaused((p) => !p)}
                  aria-label={paused ? "Play video" : "Pause video"}
                >
                  <AnimatePresence>
                    {i === active && paused && (
                      <motion.span
                        className="grid h-16 w-16 place-items-center rounded-full bg-paper/20 backdrop-blur-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <span className="ml-1 block h-0 w-0 border-y-[11px] border-l-[17px] border-y-transparent border-l-paper" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {/* meta */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 pb-8">
                  <span className="label inline-flex items-center gap-2 rounded-full border border-paper/30 px-3 py-1 text-[9px] text-paper/80">
                    {reel.format}
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(1.5rem,5vw,2rem)] leading-tight">
                    {reel.title}
                  </h2>
                  <p className="mt-1.5 max-w-[26rem] text-[12.5px] leading-relaxed text-paper/70">
                    {reel.note}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-paper/40">
                    <span>
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(reels.length).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-paper/30" />
                    <span className="flex items-center gap-1 text-paper/55">
                      Swipe up
                      <span className="bob inline-block text-ember">&#8593;</span>
                    </span>
                  </div>
                </div>

                {/* progress */}
                <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-paper/20">
                  <div
                    className="h-full bg-ember"
                    style={{
                      width: i === active ? `${Math.min(progress, 100)}%` : "0%",
                    }}
                  />
                </div>
              </section>
            ))}
          </div>

        </div>

        {/* desktop right rail */}
        <aside className="hidden w-40 shrink-0 flex-col justify-center gap-3 lg:flex">
          <p className="label text-paper/35">Next up</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={reels[(active + 1) % reels.length].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="font-display text-[15px] leading-tight text-paper/80">
                {reels[(active + 1) % reels.length].title}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-paper/35">
                {reels[(active + 1) % reels.length].format}
              </p>
            </motion.div>
          </AnimatePresence>
          <button
            onClick={() => goTo((active + 1) % reels.length)}
            className="mt-2 flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 text-paper/70 transition-colors hover:border-ember hover:text-ember"
            aria-label="Next reel"
          >
            &#8595;
          </button>
        </aside>
      </div>

      {/* mobile footer chrome */}
      <div className="relative z-30 flex items-center justify-between px-5 py-3 md:hidden">
        <span className="label text-[9px] text-paper/40">
          Reel {String(active + 1).padStart(2, "0")} /{" "}
          {String(reels.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          {reels.map((r, i) => (
            <button
              key={r.id}
              onClick={() => goTo(i)}
              aria-label={`Go to reel ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === active ? "w-5 bg-ember" : "w-1.5 bg-paper/30"
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
