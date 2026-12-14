"use client";

import Funnel from "./figures/Funnel";
import { Reveal, Section, SectionHeading } from "./ui";
import { conversions } from "@/data/vibeathon";

/**
 * Chapter 4: the funnel. The hero already gives the stage counts, so this chapter shows how selective each
 * step was, beside the funnel figure.
 */
export default function Stages() {
  return (
    <Section id="stages">
      <SectionHeading id="stages-title" title="300+ signed up, three won" index="04" intro="How many people made it through each stage, from signing up to the podium." />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.618fr)] lg:gap-[4.236rem]">
        <ol className="border-t border-line">
          {conversions.map((c, i) => (
            <Reveal key={c.text} as="li" delay={i * 90} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-[0.618rem] border-b border-line py-[1.618rem]">
              <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display block text-[clamp(2.058rem,4.5vw,3.33rem)] leading-none">{c.ratio}</span>
                <span className="mt-[0.618rem] block text-[1.272rem]/[1.5] text-muted">{c.text}</span>
              </span>
            </Reveal>
          ))}
          <li className="label pt-[1rem]">Approximate: the first two counts are 300+ and 60+.</li>
        </ol>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Funnel />
        </Reveal>
      </div>
    </Section>
  );
}
