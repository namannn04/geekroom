"use client";

import Figure from "./Figure";
import { Reveal, Section, SectionHeading } from "./ui";
import { feedback, lessons } from "@/data/vibeathon";


/** Chapter 11: what the winning builds had in common, and the Synapse feedback the week produced. */
export default function Lessons() {
  return (
    <Section id="lessons">
      <SectionHeading id="lessons-title" title="What we saw across the finalists" index="11" />
      <ul className="grid gap-[0.618rem] md:grid-cols-3">
        {lessons.map((l, i) => (
          <Reveal key={l.title} as="li" delay={i * 100} className="rounded-[1.25rem] border border-line bg-ink-2 p-[1.618rem]">
            <span aria-hidden className={`block h-1 w-8 rounded-full ${i === 1 ? "bg-teal" : "bg-orange"}`} />
            <h3 className="mt-[1rem] font-display text-[1.618rem]/[1.236] leading-tight font-bold [font-stretch:85%]">{l.title}</h3>
            <p className="mt-[1rem] text-[1rem]/[1.618] leading-relaxed text-muted">{l.text}</p>
          </Reveal>
        ))}
      </ul>

      <div className="mt-[4.236rem] grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <div>
          <p className="label mb-[0.618rem] uppercase">Developer feedback for 2nd Brain Labs</p>
          <p className="mb-[1.618rem] max-w-[38.2rem] text-[1.272rem]/[1.5] leading-relaxed text-muted">
            Who reported each issue, taken from their READMEs.
          </p>
          <ol className="border-t border-line">
            {feedback.map((f, i) => (
              <Reveal key={f.text} as="li" className="relative grid grid-cols-[2.5rem_1fr] items-baseline gap-[0.618rem] border-b border-line py-[0.618rem] text-[1rem]/[1.618]">
                <span className="font-mono text-[11px] text-orange">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  {f.text}
                  <span className="mt-0.5 block text-[0.786rem]/[1.5] text-subtle">{f.by}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Figure name="Format" label="Illustration: crooked lines snapping straight" caption="Each issue came with a fix-up. Point down the file and the lines snap straight." />
        </Reveal>
      </div>
    </Section>
  );
}
