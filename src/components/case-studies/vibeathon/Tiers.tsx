"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { barnaby } from "@/data/vibeathon";
import { useReduced } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const STEP = 3.2; // seconds per tier while it plays on its own

/**
 * Barnaby's four tiers as a stepper. It walks the tiers on its own, with a hairline filling under the
 * current one; hovering or focusing a tier holds it there.
 */
export default function Tiers() {
  const reduce = useReduced();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Only walks the tiers while on screen, so a reader arrives at the first one.
  const inView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (reduce || held || !inView) return;
    const id = setTimeout(() => setI((v) => (v + 1) % barnaby.tiers.length), STEP * 1000);
    return () => clearTimeout(id);
  }, [i, held, reduce, inView]);

  const t = barnaby.tiers[i];
  return (
    <div ref={ref} className="card overflow-hidden" onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}>
      <ol className="grid grid-cols-2 border-b border-line md:grid-cols-4">
        {barnaby.tiers.map((tier, k) => (
          <li key={tier.name} className="border-line [&:not(:first-child)]:border-l max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(n+3)]:border-t">
            <button
              type="button"
              aria-pressed={k === i}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHeld(true); setI(k); } }}
              onFocus={() => { setHeld(true); setI(k); }}
              onBlur={() => setHeld(false)}
              onClick={() => setI(k)}
              className="relative block w-full px-[1.618rem] py-[1rem] text-left"
            >
              <span className="label">{String(k + 1).padStart(2, "0")}</span>
              <span className={`mt-[0.382rem] block font-display text-[1.618rem]/[1.236] font-bold [font-stretch:85%] transition-colors ${k === i ? "text-orange" : "text-paper"}`}>{tier.name}</span>
              <span className="absolute inset-x-0 bottom-0 h-px bg-line" aria-hidden />
              {k === i && (
                <motion.span
                  key={`${i}-${held}-${inView}`}
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-orange"
                  initial={{ scaleX: reduce || held || !inView ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce || held || !inView ? 0 : STEP, ease: "linear" }}
                />
              )}
            </button>
          </li>
        ))}
      </ol>
      <div className="relative min-h-[11rem] p-[1.618rem] sm:p-[1.618rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={t.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }} className="grid gap-[1.618rem] md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div>
              <p className="label uppercase">When</p>
              <p className="mt-[0.618rem] text-[1.272rem]/[1.5] leading-snug">{t.when}</p>
            </div>
            <div>
              <p className="label uppercase">What Barnaby does</p>
              <p className="mt-[0.618rem] text-[1rem]/[1.618] leading-relaxed text-muted">{t.does}</p>
            </div>
            <code className="rounded-full border border-line-strong px-[1rem] py-[0.618rem] font-mono text-[0.786rem]/[1.5] whitespace-nowrap">synapse {t.call}</code>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
