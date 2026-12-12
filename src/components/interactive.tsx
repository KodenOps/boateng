import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Wraps a link or button and pulls it slightly toward the pointer.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Small dot + ring cursor. Desktop only, grows over interactive elements.
 */
export function Cursor() {
  const x = useSpring(useMotionValue(-100), { stiffness: 900, damping: 60 });
  const y = useSpring(useMotionValue(-100), { stiffness: 900, damping: 60 });
  const ringX = useSpring(useMotionValue(-100), { stiffness: 180, damping: 22 });
  const ringY = useSpring(useMotionValue(-100), { stiffness: 180, damping: 22 });
  const scale = useSpring(useMotionValue(1), { stiffness: 300, damping: 24 });

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
      aria-hidden
      onPointerMove={undefined}
      ref={(node) => {
        if (!node) return;
        const move = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          x.set(e.clientX);
          y.set(e.clientY);
          ringX.set(e.clientX);
          ringY.set(e.clientY);
          const hit = (e.target as HTMLElement | null)?.closest(
            "a, button, [data-cursor]",
          );
          scale.set(hit ? 2.6 : 1);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      }}
    >
      <motion.span
        className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-ember"
        style={{ x, y }}
      />
      <motion.span
        className="absolute -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-ink/40"
        style={{ x: ringX, y: ringY, scale }}
      />
    </div>
  );
}
