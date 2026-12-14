"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { CountUp, Reveal, Section, SectionHeading } from "./ui";
import Media from "./Media";

type Stat = { value: number; suffix: string; label: string; decimals?: number };
type Pic = { src: string; alt: string; credit: string; creditHref: string; href?: string; play?: boolean };

/**
 * The frame every winner's chapter shares: place and track line, heading, tagline, story, a figure,
 * a ledger of four numbers, an extra block for what was particular to that build, and the links.
 */
export default function Winner({
  id, index, place, track, name, builder, tagline, text, figure, stats, extra, repo, video, media, mediaRatio = "golden",
}: {
  id: string; index: string; place: string; track: string; name: string; builder: string;
  tagline: string; text: string[]; figure: ReactNode; stats: Stat[]; extra?: ReactNode; repo: string; video?: string;
  media?: Pic; mediaRatio?: "golden" | "silver";
}) {
  return (
    <Section id={id}>
      <Reveal className="mb-[1.618rem] flex flex-wrap items-center gap-[0.618rem]">
        <span className="rounded-full bg-orange px-[0.618rem] py-[0.382rem] font-mono text-[11px] tracking-[0.08em] text-[#0d0e0c] uppercase">{place}</span>
        <span className="label uppercase">{track} · {builder}</span>
      </Reveal>
      <SectionHeading id={`${id}-title`} title={name} index={index} intro={tagline} />

      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <div className="max-w-[38.2rem]">
          {text.map((t, i) => (
            <Reveal key={i} as="p" delay={i * 90} className={`mb-[1.618rem] leading-[1.618] ${i === 0 ? "text-[1.272rem]/[1.5] text-paper" : "text-[1.272rem]/[1.5] text-muted"}`}>
              {t}
            </Reveal>
          ))}
          <Reveal delay={160} className="mt-[1.618rem] flex flex-wrap gap-[0.618rem]">
            <a href={repo} target="_blank" rel="noopener noreferrer" className="btn-primary">
              View the code <ArrowUpRight className="arrow-ur size-3.5" aria-hidden />
            </a>
            {video && (
              <a href={video} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Play className="size-3.5" aria-hidden /> Demo video
              </a>
            )}
          </Reveal>
          {media && (
            <Reveal delay={200} className="mt-[2.618rem]">
              <Media {...media} ratio={mediaRatio} video={!!media.play} position="left top" />
            </Reveal>
          )}
        </div>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">{figure}</Reveal>
      </div>

      <ul className="mt-[4.236rem] grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="border-b border-line py-[1.618rem] pr-[1rem] sm:pr-[1.618rem] max-lg:even:border-l max-lg:even:pl-[1rem] sm:max-lg:even:pl-[1.618rem] lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-[1.618rem]">
            <p className="display text-[clamp(2.058rem,5vw,4.236rem)] leading-none">
              <CountUp to={s.value} decimals={s.decimals ?? 0} />
              <span className="text-orange [text-transform:none]">{s.suffix}</span>
            </p>
            <p className="mt-[0.618rem] max-w-[22rem] text-[1rem]/[1.618] leading-snug text-muted">{s.label}</p>
          </li>
        ))}
      </ul>

      {extra && <div className="mt-[4.236rem]">{extra}</div>}
    </Section>
  );
}
