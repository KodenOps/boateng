import { MaskLine, Reveal } from "./motion-bits";

type Tile = {
  n: string;
  title: string;
  note: string;
  kind: "carousel" | "motion" | "video" | "ugc" | "ai" | "copy";
  dark?: boolean;
};

const tiles: Tile[] = [
  { n: "01", title: "Carousels", note: "Swipe-stopping slides", kind: "carousel" },
  { n: "02", title: "Graphic animations", note: "Motion for static brands", kind: "motion" },
  { n: "03", title: "Video edits", note: "Cuts with rhythm", kind: "video", dark: true },
  { n: "04", title: "UGC content", note: "Made to feel native", kind: "ugc" },
  { n: "05", title: "AI videos", note: "New tools, same story", kind: "ai" },
  { n: "06", title: "Copywriting", note: "Hooks, captions, newsletters", kind: "copy", dark: true },
];

function Ornament({ kind }: { kind: Tile["kind"] }) {
  switch (kind) {
    case "carousel":
      return (
        <div className="flex items-end gap-1.5">
          {[0.55, 0.8, 1].map((h, i) => (
            <span
              key={i}
              className="w-9 rounded-sm border border-current/30 transition-transform duration-500 group-hover:-translate-y-1"
              style={{ height: `${h * 62}px`, transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      );
    case "motion":
      return (
        <div className="flex items-end gap-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="w-1.5 origin-bottom rounded-full bg-current/70 transition-transform duration-500 group-hover:scale-y-150"
              style={{
                height: `${18 + Math.abs(4 - i) * 8}px`,
                transitionDelay: `${i * 35}ms`,
              }}
            />
          ))}
        </div>
      );
    case "video":
      return (
        <div className="grid h-16 w-16 place-items-center rounded-full border border-current/40 transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
          <span className="ml-1 block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
        </div>
      );
    case "ugc":
      return (
        <div className="flex items-center gap-2">
          <span className="h-14 w-14 rounded-full border border-current/40" />
          <span className="h-14 w-14 translate-y-3 rounded-full border border-current/40" />
          <span className="h-14 w-14 translate-y-6 rounded-full border border-current/40" />
        </div>
      );
    case "ai":
      return (
        <div className="relative h-16 w-16">
          <span className="absolute inset-0 rounded-full border border-current/40 transition-transform duration-700 group-hover:rotate-180" />
          <span className="absolute inset-3 rounded-full border border-current/40" />
          <span className="absolute inset-0 grid place-items-center text-ember">
            &#10022;
          </span>
        </div>
      );
    case "copy":
      return (
        <div className="w-32 space-y-2">
          {[1, 0.85, 0.6, 0.92, 0.45].map((w, i) => (
            <span
              key={i}
              className="block h-[2px] bg-current/55 transition-transform duration-500 group-hover:translate-x-2"
              style={{ width: `${w * 100}%`, transitionDelay: `${i * 45}ms` }}
            />
          ))}
        </div>
      );
    default:
      return null;
  }
}

export function Craft() {
  return (
    <section id="craft" className="relative bg-paper-deep px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="label flex items-center gap-3 text-ink/50">
                <span className="h-px w-8 bg-ember" />
                03 — The craft
              </span>
            </Reveal>
            <h2 className="display-tight mt-6 text-[clamp(2.4rem,6.4vw,5.4rem)]">
              <MaskLine>Formats I use</MaskLine>
              <MaskLine delay={0.08} className="italic text-ink/45">
                to build the story.
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-ink/70">
              A page needs more than one kind of post. These are the formats I
              plan for, make, and cut — chosen for the idea, not for the
              algorithm.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile, i) => (
            <Reveal key={tile.n} delay={i * 0.05}>
              <article
                className={`group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-md border p-5 transition-colors duration-500 sm:aspect-[5/4] lg:aspect-[4/5] ${
                  tile.dark
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-paper text-ink"
                }`}
                data-cursor
              >
                <div className="flex items-start justify-between">
                  <span className="label text-[9.5px] opacity-50">{tile.n}</span>
                  <span className="label text-[9.5px] opacity-50">Format</span>
                </div>

                <div className="relative z-10">
                  <Ornament kind={tile.kind} />
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-[clamp(1.6rem,2.6vw,2rem)] leading-[1.05]">
                    {tile.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] opacity-55">{tile.note}</p>
                </div>

                <span className="absolute inset-0 z-0 translate-y-full bg-ember transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="absolute right-5 top-1/2 z-10 -translate-y-1/2 text-ink opacity-0 transition-opacity delay-150 duration-300 group-hover:opacity-100">
                  &#8599;
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-[12.5px] text-ink/50">
            Full samples — carousels, edits and newsletters — are available on
            request.
          </p>
        </Reveal>
      </div>

      <div className="marquee-pause relative mt-16 overflow-hidden">
        <div
          className="marquee-track-fast flex w-max"
          style={{ animationDirection: "reverse" }}
        >
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["Every frame tells a story", "Every post has a job"].map((txt) => (
                <span key={txt} className="flex items-center">
                  <span className="whitespace-nowrap px-6 font-display text-[clamp(1.8rem,4vw,3rem)] italic">
                    {txt}
                  </span>
                  <span className="text-ember">&#10022;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
