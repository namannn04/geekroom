"use client";

import { CountUp, GrowBar, Section, SectionHeading } from "./ui";
import { produced, results } from "@/data/vibeathon";

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee mask-x overflow-hidden" aria-hidden>
      <div className={`marquee-track flex w-max gap-[0.618rem] py-[0.382rem] ${reverse ? "reverse" : ""}`}>
        {[...items, ...items].map((q, i) => (
          <span key={i} className="inline-flex items-center gap-[0.618rem] rounded-full border border-line-strong bg-ink px-[1rem] py-[0.618rem] text-[1rem]/[1.618] whitespace-nowrap">
            <span className="size-1.5 rounded-full bg-orange" />
            {q}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Chapter 2: what the week produced, as a ledger, then a strip of results from the finalists' own repos. */
export default function Produced() {
  const half = Math.ceil(results.length / 2);
  return (
    <Section id="produced">
      <SectionHeading
        id="produced-title"
        title="What came out of one week"
        index="02"
        intro="What the finalists built and published, counted from the finalist sheet and their repositories."
      />
      <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {produced.map((p, i) => (
          <li key={p.label} className="relative py-[1.618rem] pr-[1rem] sm:pr-[1.618rem] sm:max-lg:even:border-l sm:max-lg:even:border-line sm:max-lg:even:pl-[1.618rem] lg:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:nth-child(3n+1))]:border-line lg:[&:not(:nth-child(3n+1))]:pl-[1.618rem]">
            <GrowBar value={1} trackClassName="absolute inset-x-0 bottom-0 h-px !rounded-none" className="bg-line-strong !rounded-none" delay={(i % 3) * 100} />
            <p className="display text-[clamp(2.058rem,6vw,4.236rem)] leading-none">
              <CountUp to={p.value} />
              {p.suffix && <span className="text-orange">{p.suffix}</span>}
            </p>
            <div className="mt-[1rem]">
              <p className="font-display text-[1.272rem]/[1.5] font-bold [font-stretch:90%]">{p.label}</p>
              <p className="mt-[0.382rem] text-[1rem]/[1.618] leading-snug text-muted">{p.note}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="card mt-[4.236rem] overflow-hidden py-[1.618rem]">
        <div className="mb-[1.618rem] flex flex-wrap items-end justify-between gap-[1rem] px-[1.618rem] sm:px-[1.618rem]">
          <p className="max-w-[38.2rem] text-[1.272rem]/[1.5] leading-relaxed text-muted">Results the finalists measured and published. Hover to pause.</p>
          <p className="label">From the finalists&apos; READMEs</p>
        </div>
        <Marquee items={results.slice(0, half)} />
        <Marquee items={results.slice(half)} reverse />
        <ul className="sr-only">{results.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>
    </Section>
  );
}
