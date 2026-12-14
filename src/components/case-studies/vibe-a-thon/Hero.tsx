"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft } from "lucide-react";
import { CountUp } from "./ui";
import Globe from "./figures/Globe";
import { EVENT, hero, media, meta } from "@/data/vibeathon";

/** Entrance on load, in CSS (vibe-a-thon.css .vat-in): visible without JavaScript and still under reduced motion. */
const enter = (delay: number, rise = false) => ({
  className: rise ? "vat-in vat-rise" : "vat-in",
  style: { ["--d" as string]: `${delay}s` } as CSSProperties,
});
const cx = (a: { className: string; style: CSSProperties }, extra: string) => ({ ...a, className: `${a.className} ${extra}` });

/**
 * Hero in the same arrangement as geekroom.co.in/case-studies/seven-initiatives-one-quarter: back link, label,
 * a big orange number beside a two-line title, one sentence, four stat cards (the first in orange), then a row
 * of two pictures split 61.8 / 38.2. One typeface throughout the title.
 */
export default function Hero() {
  return (
    <section className="shell pt-[11.09rem]" aria-labelledby="hero-title">
      <div {...enter(0)}>
        <Link href="/case-studies" className="btn-ghost group mb-[2.618rem] !py-2">
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          All case studies
        </Link>
      </div>

      <p {...cx(enter(0.1), "label")}>
        {[meta.breadcrumb[0], EVENT, ...meta.breadcrumb.slice(1)].join(" · ")}
      </p>

      <div className="mt-[1.618rem] flex flex-wrap items-end gap-x-[1.618rem] gap-y-[0.618rem]">
        <span aria-hidden className="vat-wipe display text-[clamp(6.854rem,24vw,17.94rem)] leading-[0.8] text-orange">
          <CountUp to={7} duration={1.2} eager />
        </span>
        <h1 id="hero-title" {...cx(enter(0.25), "display pb-[0.06em] text-[clamp(2.618rem,7vw,6.854rem)] leading-[0.95]")}>
          <span className="sr-only">7 </span>days.
          <br />
          300+ participants.
        </h1>
      </div>

      <p {...cx(enter(0.4, true), "mt-[2.618rem] max-w-[38.2rem] text-[1.272rem]/[1.5] leading-[1.618] text-muted")}>
        {hero.lede}
      </p>

      <ul className="mt-[4.236rem] grid grid-cols-2 gap-[0.618rem] lg:grid-cols-4">
        {hero.stats.map((s, i) => (
          <li
            key={s.label}
            {...cx(enter(0.5 + i * 0.08, true), `rounded-[1.618rem] p-[1rem] sm:p-[1.618rem] ${i === 0 ? "bg-orange text-[#0d0e0c]" : "border border-line bg-ink-2"}`)}
          >
            <p className="display text-[clamp(2.058rem,4.2vw,3.33rem)] leading-none">
              {"prefix" in s && s.prefix && <span className={i === 0 ? "" : "text-orange"}>{s.prefix}</span>}
              <CountUp to={s.value} eager />
              {s.suffix && <span className={i === 0 ? "" : "text-orange"}>{s.suffix}</span>}
            </p>
            <p className={`mt-[0.618rem] text-[0.786rem]/[1.5] leading-snug ${i === 0 ? "text-[#0d0e0c]/80" : "text-muted"}`}>{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-[1rem] grid gap-[0.618rem] md:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)]">
        <div {...cx(enter(0.8, true), "card flex items-center justify-center p-[1.618rem]")}>
          <div className="w-full max-w-[32rem]">
            <Globe />
          </div>
        </div>
        <a
          href={media.poster.creditHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${media.poster.alt} (Luma, opens in a new tab)`}
          {...cx(enter(0.9, true), "group relative block aspect-square overflow-hidden rounded-[1.618rem] bg-[#121212] md:aspect-auto")}
        >
          <Image src={media.poster.src} alt="" fill sizes="(min-width: 768px) 38vw, 100vw" className="object-contain transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" priority />
          <span className="label absolute bottom-[1rem] left-[1rem] rounded-full bg-[#0d0e0c]/80 px-[0.618rem] py-[0.382rem] text-[#eeece6]">Event poster · Luma</span>
        </a>
      </div>
    </section>
  );
}
