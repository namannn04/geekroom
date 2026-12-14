"use client";

import Clocks from "./figures/Clocks";
import { Reveal, Section, SectionHeading } from "./ui";
import { places, reach } from "@/data/vibeathon";

/**
 * Chapter 1: reach. The finalists' local clocks when the live rounds began, and the countries they joined from.
 */
export default function Reach() {
  return (
    <Section id="reach">
      <SectionHeading id="reach-title" title="300+ participants, 30+ countries" index="01" intro={reach.intro} />

      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <Reveal className="card p-[1.618rem] sm:p-[2.618rem]">
          <Clocks />
          <p className="mt-[1.618rem] max-w-[38.2rem] text-[1rem]/[1.618] leading-relaxed text-muted">{reach.clocksNote}</p>
        </Reveal>
        <div>
          <p className="label mb-[1rem] uppercase">Where the finalists joined from</p>
          <ul className="border-t border-line">
            {places.map((p, i) => (
              <Reveal key={p.id} as="li" delay={i * 70} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-[1rem] border-b border-line py-[1rem]">
                <span className="font-display text-[1.272rem]/[1.5] font-bold [font-stretch:90%]">{p.name}</span>
                <span className="label tnum">{p.local} local</span>
              </Reveal>
            ))}
          </ul>
          <p className="label mt-[1rem]">Local time when the rounds began at 6:00 PM IST.</p>
        </div>
      </div>
    </Section>
  );
}
