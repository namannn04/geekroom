"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp } from "lucide-react";
import { useScrollTo } from "./scroll";

export const CHAPTERS = [
  { id: "reach", label: "300+ participants, 30+ countries" },
  { id: "produced", label: "What came out of one week" },
  { id: "brief", label: "The brief" },
  { id: "stages", label: "300+ signed up, three won" },
  { id: "judging", label: "Six criteria" },
  { id: "finalists", label: "14 finalists" },
  { id: "podium", label: "The winners" },
  { id: "barnaby", label: "1st · Barnaby" },
  { id: "emailchrono", label: "2nd · EmailChrono" },
  { id: "synapseiq", label: "3rd · SynapseIQ" },
  { id: "lessons", label: "Across the finalists" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** A floating chapter marker: shows where the reader is, and opens into a contents list. */
export default function ChapterNav() {
  const scrollToTarget = useScrollTo();
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const [footer, setFooter] = useState(false);

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setCurrent(CHAPTERS.findIndex((c) => c.id === e.target.id)); }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => { if (window.scrollY < window.innerHeight * 0.6) setCurrent(-1); };
    // Hidden once the story ends (the closing panel and the footer), where it would only cover content.
    const ends = [document.querySelector("[data-vat-end]"), document.querySelector("footer")].filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const fo = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setFooter(seen.size > 0);
    }, { rootMargin: "0px 0px -20% 0px" });
    ends.forEach((el) => fo.observe(el));
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); fo.disconnect(); window.removeEventListener("scroll", top); };
  }, []);

  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, []);

  const visible = current >= 0 && !footer;
  const c = CHAPTERS[Math.max(current, 0)];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          ref={navRef}
          aria-label="Chapters"
          className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <motion.div layout transition={{ duration: 0.4, ease }} className="overflow-hidden rounded-[1.618rem] border border-line-strong bg-ink/85 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <AnimatePresence initial={false}>
              {open && (
                <motion.ol
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="w-[min(20rem,calc(100vw-2.5rem))] px-[0.618rem] pt-[0.618rem]"
                >
                  {CHAPTERS.map((ch, i) => (
                    <li key={ch.id}>
                      <a
                        href={`#${ch.id}`}
                        onClick={(e) => { e.preventDefault(); setOpen(false); scrollToTarget(`#${ch.id}`); }}
                        className={`flex items-center justify-between rounded-[1rem] px-[0.618rem] py-[0.618rem] text-[0.786rem]/[1.5] transition-colors hover:bg-ink-3 ${i === current ? "text-orange" : "text-muted"}`}
                      >
                        {ch.label}
                        <span className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      </a>
                    </li>
                  ))}
                </motion.ol>
              )}
            </AnimatePresence>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex w-full min-w-[15rem] items-center gap-[0.618rem] px-[1rem] py-[0.618rem]"
            >
              <span className="font-mono text-[11px] text-orange tnum">{String(current + 1).padStart(2, "0")}/{CHAPTERS.length}</span>
              <span className="relative h-5 flex-1 overflow-hidden text-left text-[0.786rem]/[1.5]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={c.id} className="absolute inset-0 truncate" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                    {c.label}
                  </motion.span>
                </AnimatePresence>
              </span>
              <ChevronUp className={`size-4 text-subtle transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
              <span className="sr-only">{open ? "Close chapter list" : "Open chapter list"}</span>
            </button>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
