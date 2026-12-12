import { useEffect } from "react";
import Lenis from "lenis";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Work } from "./components/Work";
import { Craft } from "./components/Craft";
import { ReelsTeaser } from "./components/ReelsTeaser";
import { Services } from "./components/Services";
import { Toolkit } from "./components/Toolkit";
import { WhyMe } from "./components/WhyMe";
import { Contact, Footer } from "./components/Contact";
import { ReelsPage } from "./components/ReelsPage";
import { Cursor } from "./components/interactive";
import { contact } from "./lib/data";
import { useRoute } from "./lib/router";

export default function App() {
  const path = useRoute();
  const isReels = path.startsWith("/reels");

  useEffect(() => {
    document.title = isReels
      ? "Reels — Mary Boateng"
      : "Mary Boateng — Social Media Creative & Editor";
  }, [isReels]);

  useEffect(() => {
    if (isReels) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: 0, duration: 1.2 });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [isReels]);

  if (isReels) return <ReelsPage />;

  return (
    <div className="grain relative min-h-screen bg-paper text-ink">
      <Cursor />
      <Nav email={contact.email} />
      <main>
        <Hero email={contact.email} />
        <Marquee />
        <About />
        <Work />
        <Craft />
        <ReelsTeaser />
        <Services />
        <Toolkit />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
