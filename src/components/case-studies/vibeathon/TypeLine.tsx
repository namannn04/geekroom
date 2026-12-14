"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { useReduced } from "./ui";
import { IN_VIEW_MARGIN } from "./config";

/** A command line that types itself once on screen, then rests with a blinking caret. */
export default function TypeLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: IN_VIEW_MARGIN });
  const reduce = useReduced();
  // Server HTML carries the whole line; on mount it empties, ready to type.
  const [n, setN] = useState(text.length);
  useEffect(() => { if (!reduce) setN(0); }, [reduce]);
  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      id = setInterval(() => { i++; setN(i); if (i >= text.length) clearInterval(id); }, 38);
    }, delay);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [inView, reduce, text, delay]);
  return (
    <span ref={ref} className="font-mono text-[0.786rem]/[1.5]">
      <span className="text-orange">$ </span>
      {text.slice(0, n)}
      <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55ch] translate-y-[0.15em] bg-paper/70" aria-hidden />
    </span>
  );
}
