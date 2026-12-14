"use client";

import Figure from "./Figure";
import TypeLine from "./TypeLine";
import { Reveal, Section, SectionHeading } from "./ui";
import { brief } from "@/data/vibeathon";


/** Chapter 3: the brief. What Synapse is, its two build modes, and the rules of the week. */
export default function Brief() {
  return (
    <Section id="brief">
      <SectionHeading id="brief-title" title="The brief" index="03" />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <div className="max-w-[38.2rem]">
          {brief.paragraphs.map((t, i) => (
            <Reveal key={i} as="p" delay={i * 90} className={`mb-[1.618rem] leading-[1.618] ${i === 0 ? "text-[1.272rem]/[1.5] md:text-[1.618rem]/[1.236] leading-[1.5] text-paper" : "text-[1.272rem]/[1.5] text-muted"}`}>
              {t}
            </Reveal>
          ))}
          <div className="mt-[2.618rem] grid gap-[0.618rem] sm:grid-cols-2">
            {brief.modes.map((m, i) => (
              <Reveal key={m.name} delay={120 + i * 90} className="group card relative overflow-hidden p-[1.618rem]">
                <p className="label uppercase">Synapse · {m.name} mode</p>
                <p className="mt-[1rem] min-h-6"><TypeLine text={`synapse build ${m.flag}`} delay={i * 300} /></p>
                <p className="mt-[1rem] text-[1rem]/[1.618] leading-relaxed text-muted">{m.text}</p>
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-orange transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100" />
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
          <ul className="mt-[1.618rem] flex flex-wrap gap-[0.618rem]" aria-label="The rules">
            {brief.rules.map((r) => (
              <li key={r} className="rounded-full border border-line-strong px-[1rem] py-[0.382rem] text-[0.786rem]/[1.5] text-muted transition-colors hover:border-orange hover:text-paper">
                {r}
              </li>
            ))}
          </ul>
          </Reveal>
        </div>
        <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
          <Figure name="Rebuild" label="Illustration: code turned into agent tools" caption="Synapse reads a codebase and turns parts of it into tools an agent can call." />
        </Reveal>
      </div>
    </Section>
  );
}
