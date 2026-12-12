const items = [
  "Content strategy",
  "Video editing",
  "UGC content",
  "Graphic design",
  "Copywriting",
  "Community",
  "Storytelling",
  "Instagram & TikTok SEO",
];

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-xl italic md:text-2xl">
            {item}
          </span>
          <span className="text-ember">&#10022;</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-pause relative overflow-hidden border-y border-paper/15 bg-ink py-4 text-paper">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
