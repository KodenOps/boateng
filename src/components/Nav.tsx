import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { navigate } from "../lib/router";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Craft", href: "#craft" },
  { label: "Reels", href: "/reels" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Nav({ email }: { email: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[65] h-[2px] origin-left bg-ember"
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-[62] transition-colors duration-500 ${
          scrolled && !open
            ? "border-b border-ink/10 bg-paper/80 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10">
          <a
            href="#top"
            className="group flex items-baseline gap-2"
            aria-label="Mary Boateng, back to top"
          >
            <span className="font-display text-xl leading-none tracking-tight">
              MB
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-ink/50 sm:inline">
              / Mary Boateng
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={
                  l.href.startsWith("/")
                    ? (e) => {
                        e.preventDefault();
                        navigate(l.href);
                      }
                    : undefined
                }
                className="label link-underline text-ink/70 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`mailto:${email}`}
              className="group relative overflow-hidden rounded-full bg-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-paper"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                Work with me
              </span>
              <span className="absolute inset-0 z-0 translate-y-full bg-ember transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            </a>
          </nav>

          <button
            className="relative z-[64] flex items-center gap-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="label text-ink/60">{open ? "Close" : "Menu"}</span>
            <span className="flex h-4 w-6 flex-col justify-between">
              <span
                className={`h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-full bg-ink transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-full bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[61] flex flex-col justify-between bg-ink px-6 pb-10 pt-24 text-paper md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    if (l.href.startsWith("/")) {
                      e.preventDefault();
                      navigate(l.href);
                    }
                    setOpen(false);
                  }}
                  className="flex items-baseline justify-between border-b border-paper/15 py-4 font-display text-4xl"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.5 }}
                >
                  {l.label}
                  <span className="label text-paper/40">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <div className="space-y-4">
              <p className="label text-paper/40">Say hello</p>
              <a href={`mailto:${email}`} className="block font-display text-2xl text-ember">
                {email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
