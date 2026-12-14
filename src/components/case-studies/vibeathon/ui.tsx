"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { IN_VIEW_MARGIN } from "./config";

/**
 * Section heading in the layout geekroom.co.in uses on its case studies: the title in the condensed display
 * face, the section index in parentheses beside it, an optional intro below. One font and one colour for the
 * whole title. On entry each word rises out of a mask; nothing changes width, so the lines never re-wrap.
 */
export function SectionHeading({ title, index, intro, id }: { title: string; index: string; intro?: ReactNode; id?: string }) {
  const words = title.split(" ");
  return (
    <div className="mb-[4.236rem]">
      <div className="flex items-start gap-[1rem]">
        <h2 id={id} data-reveal className="sh display min-w-0 text-[clamp(2.058rem,6.5vw,5.388rem)]">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="sh-mask">
                <span className="sh-word" style={{ ["--i" as string]: i } as CSSProperties}>{w}</span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h2>
        <span className="label mt-[0.618rem] shrink-0 tabular-nums" aria-hidden>({index})</span>
      </div>
      {intro && (
        <p data-reveal style={{ ["--reveal-delay" as string]: "140ms" } as CSSProperties} className="mt-[1.618rem] max-w-[38.2rem] text-[1.272rem]/[1.5] leading-[1.618] text-muted">
          {intro}
        </p>
      )}
    </div>
  );
}

/**
 * The reduced-motion preference, but false until mounted. useReducedMotion() is null on the server and
 * true on the client for these visitors, and that difference in initial render broke hydration.
 */
export function useReduced() {
  const pref = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!pref;
}

/** A number that counts up once it is on screen. Tabular figures keep the width steady while it runs. */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className = "",
  eager = false,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  /** Count as soon as any part is on screen (for the hero, whose numbers sit near the fold) */
  eager?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: eager ? "0px" : IN_VIEW_MARGIN });
  const reduce = useReduced();
  const fmt = (n: number) => prefix + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  const [text, setText] = useState(fmt(to));

  useEffect(() => {
    if (!inView || reduce) { setText(fmt(to)); return; }
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setText(fmt(v)) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to, reduce]);

  // Server HTML carries the final value (correct without JS). On mount it resets to zero, ready to count.
  useEffect(() => {
    if (!reduce) setText(fmt(0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <span ref={ref} className={`tnum ${className}`}>{text}</span>;
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "p" | "section" }) {
  return (
    <Tag data-reveal className={className} style={{ ["--reveal-delay" as string]: `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`shell scroll-mt-28 pt-[6.854rem] md:pt-[11.09rem] ${className}`}>
      {children}
    </section>
  );
}

/**
 * A horizontal bar that grows to `value` (0–1) once its track is on screen. The observer watches the track,
 * because the bar itself starts at scaleX(0) and has no area to intersect.
 */
export function GrowBar({ value, className = "", trackClassName = "", delay = 0 }: { value: number; className?: string; trackClassName?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: IN_VIEW_MARGIN });
  const reduce = useReduced();
  return (
    <div ref={ref} className={`overflow-hidden rounded-full ${trackClassName}`}>
      <div
        className={`h-full origin-left rounded-full ${className}`}
        style={{
          transform: `scaleX(${inView || reduce ? value : 0})`,
          transition: reduce ? "none" : `transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        }}
      />
    </div>
  );
}
