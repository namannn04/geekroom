"use client";

import Rubric from "./figures/Rubric";
import { GrowBar, Reveal, Section, SectionHeading } from "./ui";
import { rounds, rubric } from "@/data/vibeathon";


/** Chapter 5: the rubric as a ring and a ledger, then the dates from sign-up to the final. */
export default function Judging() {
  return (
    <Section id="judging">
      <SectionHeading
        id="judging-title"
        title="Six criteria, scored out of 100"
        index="05"
        intro="Every finalist presented live and was scored out of 100 on the same six criteria. A fifth of the score was how well the project used Synapse."
      />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <Reveal className="card order-2 p-[1.618rem] sm:p-[2.618rem] lg:order-1">
          <Rubric />
        </Reveal>
        <ul className="order-1 border-t border-line lg:order-2">
          {rubric.map((c, i) => (
            <li key={c.name} className="grid grid-cols-[1fr_6rem_2.5rem] items-center gap-[1rem] border-b border-line py-[1rem]">
              <span className="text-[1rem]/[1.618]">{c.name}</span>
              <GrowBar value={c.points / 25} trackClassName="h-1.5 bg-ink-3" className={c.name.startsWith("Synapse") ? "bg-orange" : "bg-paper/60"} delay={i * 80} />
              <span className="display text-right text-[1.618rem]/[1.236] tnum">{c.points}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* The road to the final: a hairline draws across, and each date drops in after it. */}
      <div className="mt-[4.236rem]">
        <p className="label mb-[1.618rem] uppercase">The road to the final</p>
        <ol className="relative grid gap-[1.618rem] md:grid-cols-4 md:gap-[1.618rem]">
          <Reveal as="div" className="absolute top-[0.45rem] right-0 left-0 hidden h-px bg-line-strong md:block">
            <span aria-hidden />
          </Reveal>
          {rounds.map((r, i) => (
            <Reveal key={r.date} as="li" delay={120 + i * 120} className="relative">
              <span className={`relative z-10 block size-3.5 rounded-full border-2 border-ink ${i >= 2 ? "bg-orange" : "bg-paper"}`} />
              <p className="label mt-[1rem] uppercase">{r.date}</p>
              <p className="mt-[0.382rem] font-display text-[1.272rem]/[1.5] leading-tight font-bold [font-stretch:90%]">{r.title}</p>
              <p className="mt-[0.382rem] text-[1rem]/[1.618] leading-snug text-muted">{r.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
