"use client";

import { ArrowDown } from "lucide-react";
import Figure from "./Figure";
import Compare from "./Compare";
import Tiers from "./Tiers";
import Winner from "./Winner";
import Compose from "./figures/Compose";
import Podium from "./figures/Podium";
import { Reveal, Section, SectionHeading } from "./ui";
import { useScrollTo } from "./scroll";
import { barnaby, emailchrono, media, podium, synapseiq } from "@/data/vibeathon";

const anchor = { 1: "barnaby", 2: "emailchrono", 3: "synapseiq" } as const;
const ordinal = { 1: "1st", 2: "2nd", 3: "3rd" } as const;

/** Chapter 7: the podium figure, with a row per winner that jumps to its chapter. */
export function PodiumSection() {
  const scrollToTarget = useScrollTo();
  const ranked = [...podium].sort((a, b) => a.place - b.place);
  return (
    <Section id="podium">
      <SectionHeading id="podium-title" title="The winners" index="07" intro="The judges picked three winners on 9 Dec." />
      <div className="grid items-start gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
        <Reveal className="card p-[1.618rem] sm:p-[2.618rem]">
          <Podium />
        </Reveal>
        <ol className="border-t border-line">
          {ranked.map((w) => {
            const id = anchor[w.place as 1 | 2 | 3];
            return (
              <li key={w.name} className="border-b border-line">
                <a
                  href={`#${id}`}
                  onClick={(e) => { e.preventDefault(); scrollToTarget(`#${id}`); }}
                  className="group grid grid-cols-[4.236rem_minmax(0,1fr)_auto] items-center gap-[1rem] py-[1rem]"
                >
                  <span className="display text-[2.618rem]/[1] text-orange">{ordinal[w.place as 1 | 2 | 3]}</span>
                  <span>
                    <span className="block font-display text-[1.618rem]/[1.236] font-bold [font-stretch:85%]">{w.name}</span>
                    <span className="block text-[0.786rem]/[1.5] text-subtle">{w.builder} · {w.country}</span>
                  </span>
                  <ArrowDown className="size-4 text-subtle transition-transform duration-300 group-hover:translate-y-1 group-hover:text-orange" aria-hidden />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

export function Barnaby() {
  return (
    <Winner
      id="barnaby"
      index="08"
      place="1st place"
      track="Open innovation · India"
      builder="Tanishk Narula"
      name="Barnaby"
      tagline={barnaby.tagline}
      text={barnaby.text}
      figure={<Figure name="Lockers" label="Illustration: a bank of lockers, one opening at a time" caption="Each locker is an ability. Barnaby opens one only after you give him the key." />}
      stats={barnaby.stats}
      extra={<Tiers />}
      repo={barnaby.repo}
      video={barnaby.video}
      media={media.barnaby}
    />
  );
}

export function EmailChrono() {
  return (
    <Winner
      id="emailchrono"
      index="09"
      place="2nd place"
      track="One smart tool from many small functions · Singapore"
      builder="Iris Ng"
      name="EmailChrono"
      tagline={emailchrono.tagline}
      text={emailchrono.text}
      figure={<Compose labels={emailchrono.tools} />}
      stats={emailchrono.stats}
      extra={
        <div className="grid items-stretch gap-[2.618rem] lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)] lg:gap-[4.236rem]">
          <Reveal className="card p-[1.618rem] sm:p-[1.618rem]">
            <p className="label mb-[1.618rem] uppercase">Same job, same model: 2 composed tools against 11 separate tools</p>
            <Compare rows={emailchrono.compare} oneLabel="2 composed tools" manyLabel="11 separate tools" />
          </Reveal>
          <Reveal delay={120} className="card p-[1.618rem] sm:p-[2.618rem]">
            <Figure name="Riffle" label="Illustration of chronology cards" caption="Each card in the timeline shows the emails it came from." />
          </Reveal>
        </div>
      }
      repo={emailchrono.repo}
      video={emailchrono.video}
      media={media.emailchrono}
    />
  );
}

export function SynapseIQ() {
  return (
    <Winner
      id="synapseiq"
      index="10"
      place="3rd place"
      track="Open innovation · India"
      builder="Sanidhya Vats"
      name="SynapseIQ"
      tagline={synapseiq.tagline}
      text={synapseiq.text}
      figure={<Figure name="Sieve" label="Illustration of access checks" caption="Every request is checked for who is asking, which rows they can see and which columns are hidden." />}
      stats={synapseiq.stats}
      extra={
        <Reveal className="card p-[1.618rem] sm:p-[1.618rem]">
          <p className="label mb-[1.618rem] uppercase">Twenty questions on free-tier models: one governed tool against separate tools</p>
          <Compare rows={synapseiq.compare} oneLabel="One governed tool" manyLabel="Separate tools" />
        </Reveal>
      }
      repo={synapseiq.repo}
      media={media.synapseiq}
      mediaRatio="silver"
    />
  );
}
