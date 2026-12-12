import { contact } from "../lib/data";
import { navigate } from "../lib/router";
import { Magnetic } from "./interactive";
import { MaskLine, Reveal } from "./motion-bits";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-paper px-5 pb-12 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <span className="label flex items-center gap-3 text-ink/50">
            <span className="h-px w-8 bg-ember" />
            08 — Contact
          </span>
        </Reveal>

        <h2 className="display-tight mt-8 text-[clamp(2.9rem,10vw,9rem)]">
          <MaskLine>Let&apos;s create</MaskLine>
          <MaskLine delay={0.08}>
            amazing work<span className="text-ember">.</span>
          </MaskLine>
        </h2>

        <div className="mt-12 grid gap-10 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="max-w-sm text-[15px] leading-relaxed text-ink/70">
              Tell me about the brand, the audience and the mess. I will tell you
              what the page needs next. Available for projects and retainers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={`mailto:${contact.email}`}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-7 py-4 text-[11px] uppercase tracking-[0.18em] text-paper"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                    Email me
                  </span>
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                    &#8599;
                  </span>
                  <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="label inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-ink/75 transition-colors hover:border-ink hover:text-ink"
                >
                  WhatsApp
                  <span className="text-ember">&#8599;</span>
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="label mb-3 text-ink/45">Email</p>
              <a
                href={`mailto:${contact.email}`}
                className="link-underline break-all font-display text-[clamp(1.05rem,1.8vw,1.5rem)]"
              >
                {contact.email}
              </a>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="label mb-3 text-ink/45">Phone / WhatsApp</p>
              <a
                href={`tel:${contact.tel}`}
                className="link-underline font-display text-[clamp(1.05rem,1.8vw,1.5rem)]"
              >
                {contact.phone}
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="label mb-3 text-ink/45">Based in</p>
              <p className="font-display text-[clamp(1.05rem,1.8vw,1.5rem)]">
                {contact.base}
                <span className="text-ember">.</span>
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="label mb-3 text-ink/45">Working</p>
              <p className="text-[14px] leading-relaxed text-ink/70">
                Remotely with brands in Africa, the UK and the US. Flexible
                across time zones.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-paper px-5 pb-8 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="group flex items-center justify-center gap-2">
            <span className="font-display text-lg">MB</span>
            <span className="label md:text-[9.5px] text-[9.0px] text-ink/45">
              Mary Boateng — {contact.role}
            </span>
          </a>
          <nav className="md:flex hidden flex-wrap gap-x-6 gap-y-2">
            {[
              { l: "About", h: "#about" },
              { l: "Work", h: "#work" },
              { l: "Craft", h: "#craft" },
              { l: "Reels", h: "/reels" },
              { l: "Services", h: "#services" },
              { l: "Contact", h: "#contact" },
            ].map((x) => (
              <a
                key={x.h}
                href={x.h}
                onClick={
                  x.h.startsWith("/")
                    ? (e) => {
                        e.preventDefault();
                        navigate(x.h);
                      }
                    : undefined
                }
                className="label link-underline text-[9.5px] text-ink/50 hover:text-ink"
              >
                {x.l}
              </a>
            ))}
          </nav>
          <p className="label text-[9px] text-ink/35">
            &copy; {new Date().getFullYear()} — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
