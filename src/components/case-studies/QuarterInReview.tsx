"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star, Trophy } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import PartnerMark from "@/components/partners/PartnerMark";
import ServiceIcon from "@/components/services/ServiceIcon";
import { directory } from "@/data/partners";
import { countries, home } from "@/data/reach";
import type { Service } from "@/data/services";

/*
 * Quarter in review (Oct – Dec 2026): seven initiatives for 14 partner companies.
 * Every figure comes from the Geek Room "Quarter in Review" carousel; dates come from the event pages.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

type Kind = "global" | "india" | "organic";
const kindLabel: Record<Kind, string> = { global: "Global build challenge", india: "Across India", organic: "Organic developer marketing" };

/* ---------------------------------------------------------------- partners */

/** Partners that aren't in the directory yet */
const extraPartners: Record<string, { logo?: string; mark?: boolean; invert?: boolean }> = {
  GraftCode: { logo: "/images/partners/graftcode.png", mark: true },
  Wayzyy: { logo: "/images/partners/wayzyy.svg", mark: true },
  "Lungoor Notes": { logo: "/images/partners/lungoor-notes.png", mark: true },
};
const aliases: Record<string, string> = { Omnidimension: "OmniDimension", AWS: "Amazon Web Services" };

function Logo({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  const p = extraPartners[name] ?? directory.find((d) => d.name === (aliases[name] ?? name)) ?? {};
  return <PartnerMark name={name} logo={p.logo} mark={p.mark} invert={p.invert} size={size} />;
}

/* ---------------------------------------------------------------- data */

type Initiative = {
  n: string;
  name: string;
  kind: Kind;
  line: string;
  partners: string[];
  stats: { value: number; prefix?: string; suffix?: string; label: string }[];
  when: string;
  ran: string[];
  image?: string;
  /** Square posters are shown whole over a blurred copy instead of cropped */
  square?: boolean;
  /** Grid span classes, so five cards and the organic card tile without gaps */
  span: string;
  href?: string;
};

const initiatives: Initiative[] = [
  {
    n: "01",
    name: "Global AI Hackathon",
    kind: "global",
    line: "Our widest reach this quarter.",
    partners: ["Bifrost by Maxim AI", "Tavily", "Omnidimension", "Pathway"],
    stats: [
      { value: 3000, suffix: "+", label: "Registered" },
      { value: 65, suffix: "+", label: "Countries" },
    ],
    when: "9 Oct – 29 Nov",
    ran: ["Global hackathon", "Partner podcast", "Community promotion"],
    image: "/images/events/global-ai-hackathon.webp",
    span: "md:col-span-2 lg:col-span-2",
    href: "/case-studies/bifrost",
  },
  {
    n: "02",
    name: "Infer-a-thon",
    kind: "global",
    line: "Partner-led tracks, so every project put their tools to work.",
    partners: ["Superlinked", "Lungoor Notes"],
    stats: [
      { value: 1500, suffix: "+", label: "Registered" },
      { value: 40, suffix: "+", label: "Countries" },
    ],
    when: "5 – 20 Dec",
    ran: ["Two partner tracks", "Mentoring round", "Live finals"],
    image: "/images/events/infer-a-thon.webp",
    square: true,
    span: "lg:col-span-2",
    href: "/event/infer-a-thon",
  },
  {
    n: "03",
    name: "Vibe-a-thon",
    kind: "global",
    line: "Real products, vibe-coded with AI tools on the partner's platform.",
    partners: ["2nd Brain Labs"],
    stats: [
      { value: 20, suffix: "+", label: "Countries" },
      { value: 1000, prefix: "$", suffix: "+", label: "Prize pool" },
    ],
    when: "4 – 30 Nov",
    ran: ["7-day online build", "Working professionals", "Final judging"],
    image: "/images/events/vibe-a-thon-2nd-brain-labs.webp",
    square: true,
    span: "lg:col-span-2",
    href: "/event/vibeathon-2nd-brain-labs",
  },
  {
    n: "04",
    name: "HackSmart",
    kind: "india",
    line: "Working professionals and students from across India, at one event.",
    partners: ["Battery Smart", "AWS"],
    stats: [
      { value: 4000, suffix: "+", label: "Registered" },
      { value: 1, prefix: "₹", suffix: "L+", label: "Cash prizes" },
    ],
    when: "Registrations to 15 Dec",
    ran: ["Offline hackathon", "Hiring track", "Pre-placement interviews"],
    image: "/images/case-studies/quarter-hacksmart-prizes.webp",
    span: "lg:col-span-3",
    href: "/event/hacksmart-2",
  },
  {
    n: "05",
    name: "Code Cubicle 6.0",
    kind: "india",
    line: "The sixth edition of our hackathon series, every level of experience.",
    partners: ["Wayzyy", "Qdrant", "Cloudinary", "n8n"],
    stats: [
      { value: 4000, suffix: "+", label: "Registered" },
      { value: 180, suffix: "+", label: "Colleges" },
    ],
    when: "3 – 11 Oct",
    ran: ["Online round", "Offline finale, Noida", "Partner tracks"],
    image: "/images/events/code-cubicle-6.webp",
    span: "lg:col-span-3",
    href: "/event/cc6.0",
  },
];

const allPartners = [
  "Bifrost by Maxim AI",
  "Tavily",
  "Omnidimension",
  "2nd Brain Labs",
  "Superlinked",
  "Lungoor Notes",
  "Battery Smart",
  "AWS",
  "Wayzyy",
  "Qdrant",
  "Cloudinary",
  "n8n",
  "Pathway",
  "GraftCode",
];
const partnerOf: Record<string, string> = {
  "Bifrost by Maxim AI": "Global AI Hackathon",
  Tavily: "Global AI Hackathon",
  Omnidimension: "Global AI Hackathon",
  "2nd Brain Labs": "Vibe-a-thon",
  Superlinked: "Infer-a-thon",
  "Lungoor Notes": "Infer-a-thon",
  "Battery Smart": "HackSmart",
  AWS: "HackSmart",
  Wayzyy: "Code Cubicle 6.0",
  Qdrant: "Code Cubicle 6.0",
  Cloudinary: "Code Cubicle 6.0",
  n8n: "Code Cubicle 6.0",
  Pathway: "Global AI Hackathon + organic marketing",
  GraftCode: "Organic marketing",
};

/* ---------------------------------------------------------------- shared bits */

function CountUp({ value, prefix = "", suffix = "", run, delay = 0 }: { value: number; prefix?: string; suffix?: string; run: boolean; delay?: number }) {
  const [v, setV] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return;
    if (reduced) return setV(value);
    const c = animate(0, value, { duration: 1.6, delay, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [run, value, delay, reduced]);
  return (
    <span className="tabular-nums">
      {prefix}
      {Math.round(v).toLocaleString("en-US")}
      {suffix && <span className="text-orange">{suffix}</span>}
    </span>
  );
}

function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();
  return [ref, seen || !!reduced] as const;
}

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`shell pb-24 md:pb-32 ${className}`}>{children}</section>;
}

/* ---------------------------------------------------------------- hero */

const kpis = [
  { value: 12500, suffix: "+", label: "Registrations across four hackathons" },
  { value: 10000, suffix: "+", label: "GitHub stars, earned organically" },
  { value: 65, suffix: "+", label: "Countries in our biggest hackathon" },
  { value: 14, label: "Partner companies, all live at once" },
];

function Hero() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section className="shell pt-32 md:pt-40">
      <Link href="/case-studies" className="btn-ghost mb-10 !py-2">
        <ArrowLeft className="size-3.5" /> All case studies
      </Link>
      <p className="label">Case study · Quarter in review · Oct – Dec 2026</p>

      <div ref={ref} className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
        <motion.span
          className="display text-[clamp(8rem,24vw,19rem)] leading-[0.8] text-orange"
          initial={{ opacity: 0, y: 60, scaleY: 0.6 }}
          animate={seen ? { opacity: 1, y: 0, scaleY: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
          style={{ transformOrigin: "50% 100%" }}
        >
          <CountUp value={7} run={seen} />
        </motion.span>
        <motion.h1
          className="display pb-[0.06em] text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]"
          initial={{ opacity: 0, x: -30 }}
          animate={seen ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          initiatives.
          <br />
          One quarter.
        </motion.h1>
      </div>
      <motion.p
        className="mt-8 max-w-[38rem] text-lg leading-relaxed text-muted md:text-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={seen ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
      >
        Developer growth programs for 14 companies, all running at the same time.
      </motion.p>

      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.li
            key={k.label}
            className={`rounded-[1.25rem] p-6 md:p-7 ${i === 0 ? "bg-orange text-ink" : "border border-line bg-ink-2"}`}
            initial={{ opacity: 0, y: 30 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: EASE }}
          >
            <p className={`display text-[clamp(2.4rem,4.2vw,3.6rem)] ${i === 0 ? "[&_.text-orange]:text-ink" : ""}`}>
              <CountUp value={k.value} suffix={k.suffix} run={seen} delay={0.5 + i * 0.1} />
            </p>
            <p className={`mt-2 text-sm leading-snug ${i === 0 ? "text-ink/80" : "text-muted"}`}>{k.label}</p>
          </motion.li>
        ))}
      </ul>

      <div className="mt-4 grid gap-3 md:grid-cols-[1.6fr_1fr]">
        <Reveal className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-ink-3">
          <Image src="/images/case-studies/quarter-hacksmart-floor.webp" alt="Builders at work during HackSmart" fill priority sizes="(min-width: 768px) 62vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-ink-3 md:aspect-auto">
          <Image src="/images/case-studies/quarter-workshop.webp" alt="A workshop session with builders" fill sizes="(min-width: 768px) 38vw, 100vw" className="object-cover object-[50%_72%]" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- partner wall */

function PartnerWall() {
  const [ref, seen] = useSeen<HTMLUListElement>();
  return (
    <Section>
      <SectionHead index="01" title={<>14 partners, <em>all live at once</em></>} intro="Each company had its own program, its own lead on our side, and its own wrap-up." />
      <ul ref={ref} className="theme-dark mt-12 grid grid-cols-2 overflow-hidden rounded-[1.5rem] border border-line bg-ink sm:grid-cols-3 lg:grid-cols-7">
        {allPartners.map((name, i) => (
          <motion.li
            key={name}
            className="group relative flex min-h-36 flex-col items-center justify-center gap-3 border-r border-b border-line p-5 text-center transition-colors hover:bg-ink-2 [&_.uppercase]:text-[15px] [&_.uppercase]:whitespace-normal"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={seen ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
          >
            <span className="flex h-12 items-center justify-center">
              <Logo name={name} />
            </span>
            <span className="font-mono text-[10px] leading-tight tracking-[0.06em] text-subtle uppercase transition-colors group-hover:text-orange">
              {partnerOf[name]}
            </span>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- timeline */

const Q_START = Date.UTC(2026, 9, 1);
const Q_END = Date.UTC(2027, 0, 1);
const DAY = 86_400_000;
const pos = (iso: string) => ((Date.parse(`${iso}T00:00:00Z`) - Q_START) / (Q_END - Q_START)) * 100;

type Row = {
  name: string;
  logos: string[];
  kind: Kind;
  range: string;
  start?: string;
  end?: string;
  milestones: { iso: string; label: string }[];
  beyond?: string;
};

const rows: Row[] = [
  { name: "Code Cubicle 6.0", logos: ["Qdrant", "n8n"], kind: "india", range: "3 – 11 Oct", start: "2026-10-03", end: "2026-10-11", milestones: [{ iso: "2026-10-03", label: "3 Oct · Online round" }, { iso: "2026-10-11", label: "11 Oct · Offline finale, Noida" }] },
  {
    name: "Global AI Hackathon",
    logos: ["Bifrost by Maxim AI"],
    kind: "global",
    range: "9 Oct – 29 Nov",
    start: "2026-10-09",
    end: "2026-11-29",
    milestones: [{ iso: "2026-11-01", label: "1 Nov · Problem statements live" }, { iso: "2026-11-15", label: "15 Nov · Prototypes due" }, { iso: "2026-11-29", label: "29 Nov · Judging round" }],
  },
  {
    name: "Vibe-a-thon",
    logos: ["2nd Brain Labs"],
    kind: "global",
    range: "4 – 30 Nov",
    start: "2026-11-04",
    end: "2026-11-30",
    milestones: [{ iso: "2026-11-15", label: "15 Nov · Registration closes" }, { iso: "2026-11-21", label: "21 Nov · Building ends" }, { iso: "2026-11-30", label: "30 Nov · Final judging" }],
  },
  {
    name: "Infer-a-thon",
    logos: ["Superlinked"],
    kind: "global",
    range: "5 – 20 Dec",
    start: "2026-12-05",
    end: "2026-12-20",
    milestones: [{ iso: "2026-12-05", label: "5 Dec · Problem statements, building starts" }, { iso: "2026-12-12", label: "12 Dec · Mentoring and evaluation" }, { iso: "2026-12-20", label: "20 Dec · Finals" }],
  },
  { name: "HackSmart", logos: ["Battery Smart"], kind: "india", range: "Registrations to 15 Dec", milestones: [{ iso: "2026-12-15", label: "15 Dec · Registration closes" }], beyond: "Finale Feb 2027" },
  { name: "Pathway", logos: ["Pathway"], kind: "organic", range: "Through the quarter", start: "2026-10-01", end: "2026-12-31", milestones: [] },
  { name: "GraftCode", logos: ["GraftCode"], kind: "organic", range: "Through the quarter", start: "2026-10-01", end: "2026-12-31", milestones: [] },
];

const kindColor: Record<Kind, string> = { global: "var(--orange)", india: "color-mix(in oklab, var(--orange) 55%, var(--ink-3))", organic: "var(--teal)" };

function Timeline() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const months = [
    { label: "Oct", at: 0 },
    { label: "Nov", at: pos("2026-11-01") },
    { label: "Dec", at: pos("2026-12-01") },
  ];
  return (
    <Section>
      <SectionHead index="02" title={<>The quarter, <em>week by week</em></>} intro="Seven programs overlapping, each on its own schedule. Hover a dot for the milestone." />

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-[0.04em] text-muted">
        {(Object.keys(kindLabel) as Kind[]).map((k) => (
          <span key={k} className="inline-flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full" style={{ background: kindColor[k] }} />
            {kindLabel[k]}
          </span>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] tracking-[0.04em] text-subtle md:hidden">Scroll sideways to see the whole quarter →</p>
      <div ref={ref} className="mt-3 overflow-x-auto rounded-[1.5rem] border border-line bg-ink-2 p-4 md:p-6">
        <div className="min-w-[860px]">
          {/* month header */}
          <div className="grid grid-cols-[17rem_1fr] gap-4">
            <span />
            <div className="relative h-7">
              {months.map((m) => (
                <span key={m.label} className="absolute top-0 font-mono text-xs tracking-[0.12em] text-subtle uppercase" style={{ left: `${m.at}%` }}>
                  <span className="pl-2">{m.label} 2026</span>
                </span>
              ))}
            </div>
          </div>

          <ol className="relative">
            {rows.map((r, i) => {
              const left = r.start ? pos(r.start) : 0;
              const width = r.start && r.end ? pos(r.end) - left + (DAY / (Q_END - Q_START)) * 100 : 0;
              return (
                <li key={r.name} className="grid grid-cols-[17rem_1fr] items-center gap-4 border-t border-line py-3">
                  <div className="min-w-0">
                    <span className="block truncate font-display text-base leading-tight font-bold [font-stretch:90%]">{r.name}</span>
                    <span className="mt-1.5 flex items-center gap-2">
                      <span className="theme-dark inline-flex h-7 shrink-0 items-center rounded-md bg-ink px-2 [&_img]:max-h-4 [&_img]:size-auto [&_span]:gap-1.5 [&_span]:text-[10px] [&_.size-6]:size-4">
                        <Logo name={r.logos[0]} />
                      </span>
                      <span className="truncate font-mono text-[11px] text-subtle">{r.range}</span>
                    </span>
                  </div>

                  <div className="relative h-10">
                    {months.slice(1).map((m) => (
                      <span key={m.label} aria-hidden className="absolute inset-y-[-0.75rem] w-px bg-line" style={{ left: `${m.at}%` }} />
                    ))}
                    {width > 0 && (
                      <motion.span
                        className={`absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full ${r.kind === "organic" ? "opacity-80" : ""}`}
                        style={{
                          left: `${left}%`,
                          width: `${width}%`,
                          background: r.kind === "organic" ? `repeating-linear-gradient(135deg, var(--teal) 0 8px, color-mix(in oklab, var(--teal) 70%, var(--ink-2)) 8px 14px)` : kindColor[r.kind],
                          transformOrigin: "0% 50%",
                        }}
                        initial={{ scaleX: 0 }}
                        animate={seen ? { scaleX: 1 } : {}}
                        transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                      />
                    )}
                    {r.milestones.map((m, j) => (
                      <motion.span
                        key={m.iso}
                        tabIndex={0}
                        className="group absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 outline-none"
                        style={{ left: `${pos(m.iso) + DAY / (Q_END - Q_START) * 50}%` }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={seen ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.9 + i * 0.12 + j * 0.08, ease: EASE }}
                      >
                        <span className="block size-4 rounded-full border-2 border-ink-2 bg-paper transition-transform group-hover:scale-125 group-focus:scale-125" />
                        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-paper px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-ink opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                          {m.label}
                        </span>
                      </motion.span>
                    ))}
                    {r.beyond && (
                      <motion.span
                        className="absolute top-1/2 right-0 inline-flex -translate-y-1/2 items-center gap-1 rounded-full border border-line-strong bg-ink px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-muted"
                        initial={{ opacity: 0, x: -12 }}
                        animate={seen ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 1.2, ease: EASE }}
                      >
                        {r.beyond} <ArrowRight className="size-3" />
                      </motion.span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <p className="mt-3 font-mono text-[11px] tracking-[0.04em] text-subtle">Dates from each event&apos;s schedule. Organic marketing ran alongside the events all quarter.</p>
    </Section>
  );
}

/* ---------------------------------------------------------------- charts */

type Bar = { name: string; value: number; suffix?: string; logo: string; note: string };

function BarChart({ title, total, bars, max, color }: { title: string; total?: ReactNode; bars: Bar[]; max: number; color: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div ref={ref} className="flex h-full flex-col rounded-[1.5rem] border border-line bg-ink-2 p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="label">{title}</p>
        {total}
      </div>
      <ol className="mt-8 flex flex-1 flex-col justify-center gap-4" onMouseLeave={() => setHover(null)}>
        {bars.map((b, i) => (
          <li
            key={b.name}
            tabIndex={0}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            className="group relative outline-none transition-opacity"
            style={{ opacity: hover === null || hover === i ? 1 : 0.4 }}
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-base font-bold [font-stretch:90%]">{b.name}</span>
              <span className="display text-2xl">
                <CountUp value={b.value} suffix={b.suffix} run={seen} delay={i * 0.15} />
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-ink-3">
              <motion.span
                className="block h-full rounded-full"
                style={{ width: `${(b.value / max) * 100}%`, background: color, transformOrigin: "0% 50%" }}
                initial={{ scaleX: 0 }}
                animate={seen ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
              />
            </div>
            <span
              className={`pointer-events-none absolute -top-2 right-0 z-10 -translate-y-full rounded-lg bg-paper px-3 py-2 text-xs text-ink shadow-lg transition-opacity ${hover === i ? "opacity-100" : "opacity-0"}`}
            >
              <span className="font-bold">{b.name}</span> · {b.note}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Numbers() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Section>
      <SectionHead index="03" title={<>Where the <em>builders</em> came from</>} intro="Registrations and reach, event by event." />
      <div ref={ref} className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <BarChart
          title="Registrations by hackathon"
          max={4000}
          color="var(--orange)"
          total={
            <p className="display text-[clamp(2.4rem,4vw,3.4rem)] leading-none">
              <CountUp value={12500} suffix="+" run={seen} />
              <span className="ml-2 align-middle font-mono text-xs tracking-[0.1em] text-subtle uppercase">total</span>
            </p>
          }
          bars={[
            { name: "HackSmart", value: 4000, suffix: "+", logo: "Battery Smart", note: "Battery Smart, AWS" },
            { name: "Code Cubicle 6.0", value: 4000, suffix: "+", logo: "Qdrant", note: "Wayzyy, Qdrant, Cloudinary, n8n" },
            { name: "Global AI Hackathon", value: 3000, suffix: "+", logo: "Bifrost by Maxim AI", note: "Bifrost, Tavily, Omnidimension, Pathway" },
            { name: "Infer-a-thon", value: 1500, suffix: "+", logo: "Superlinked", note: "Superlinked, Lungoor Notes" },
          ]}
        />
        <BarChart
          title="Countries taking part"
          max={65}
          color="var(--teal)"
          bars={[
            { name: "Global AI Hackathon", value: 65, suffix: "+", logo: "Bifrost by Maxim AI", note: "3,000+ registered" },
            { name: "Infer-a-thon", value: 40, suffix: "+", logo: "Superlinked", note: "1,500+ registered" },
            { name: "Vibe-a-thon", value: 20, suffix: "+", logo: "2nd Brain Labs", note: "With 2nd Brain Labs" },
          ]}
        />
      </div>
      <Flags />
    </Section>
  );
}

/* ---------------------------------------------------------------- flags */

/** ISO 3166 codes for the countries in data/reach, so each gets its flag */
const iso: Record<string, string> = {
  India: "IN", Philippines: "PH", Malaysia: "MY", Indonesia: "ID", Singapore: "SG", Japan: "JP", "South Korea": "KR", China: "CN",
  "Hong Kong": "HK", Vietnam: "VN", Thailand: "TH", "Saudi Arabia": "SA", UAE: "AE", Qatar: "QA", Bahrain: "BH", Jordan: "JO",
  Lebanon: "LB", Israel: "IL", Iraq: "IQ", Syria: "SY", Turkey: "TR", Azerbaijan: "AZ", Uzbekistan: "UZ", Kyrgyzstan: "KG",
  Pakistan: "PK", Bangladesh: "BD", "Sri Lanka": "LK", Nepal: "NP", "United Kingdom": "GB", Ireland: "IE", France: "FR", Spain: "ES",
  Italy: "IT", Belgium: "BE", Austria: "AT", Sweden: "SE", Iceland: "IS", Poland: "PL", Romania: "RO", Ukraine: "UA", Russia: "RU",
  Kosovo: "XK", Nigeria: "NG", Ghana: "GH", Kenya: "KE", Egypt: "EG", "South Africa": "ZA", Ethiopia: "ET", Uganda: "UG",
  Cameroon: "CM", Tunisia: "TN", Algeria: "DZ", Togo: "TG", "DR Congo": "CD", "United States": "US", Canada: "CA", Nicaragua: "NI",
  "St Kitts & Nevis": "KN", Brazil: "BR", Argentina: "AR", Chile: "CL", Colombia: "CO", Peru: "PE", Bolivia: "BO", Australia: "AU",
};
const flag = (name: string) => [...(iso[name] ?? "")].map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65)).join("");

function FlagRow({ names, reverse = false }: { names: string[]; reverse?: boolean }) {
  return (
    <div className="flag-row testimonial-mask overflow-hidden">
      <ul className={`flag-track flex w-max gap-2 py-1 ${reverse ? "flag-track-reverse" : ""}`}>
        {[...names, ...names].map((n, i) => (
          <li
            key={`${n}-${i}`}
            aria-hidden={i >= names.length}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-ink px-4 py-2 transition-colors hover:border-orange"
          >
            <span className="text-2xl leading-none">{flag(n)}</span>
            <span className="text-sm whitespace-nowrap">{n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Flags() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const names = [home.name, ...countries.map((c) => c.name)];
  const half = Math.ceil(names.length / 2);
  return (
    <div ref={ref} className="mt-4 overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 py-8 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 px-6 md:px-8">
        <div>
          <p className="label">Builders from around the world</p>
          <p className="mt-3 max-w-[30rem] text-muted">Countries builders have registered from for our global hackathons. Hover to pause.</p>
        </div>
        <p className="display text-[clamp(3rem,7vw,5.5rem)] leading-none">
          <CountUp value={65} suffix="+" run={seen} />
          <span className="ml-3 align-middle font-mono text-xs tracking-[0.1em] text-subtle uppercase">countries</span>
        </p>
      </div>
      <div className="mt-8 space-y-2">
        <FlagRow names={names.slice(0, half)} />
        <FlagRow names={names.slice(half)} reverse />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- initiative cards */

function InitiativeCard({ it, i }: { it: Initiative; i: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>();
  return (
    <motion.li
      ref={ref}
      className={`group flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 transition-colors hover:border-line-strong ${it.span}`}
      initial={{ opacity: 0, y: 40 }}
      animate={seen ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: EASE }}
    >
      {it.image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-ink-3">
          {it.square && <Image src={it.image} alt="" fill sizes="20vw" className="scale-125 object-cover opacity-50 blur-2xl" />}
          <Image
            src={it.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={`${it.square ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.04]`}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[11px] tracking-[0.06em] uppercase">
            <span className="text-orange">{it.n}</span> <span className="text-subtle">· {kindLabel[it.kind]}</span>
          </p>
          <p className="font-mono text-[11px] tracking-[0.06em] whitespace-nowrap text-subtle uppercase">{it.when}</p>
        </div>
        <h3 className="mt-3 font-display text-3xl leading-none font-bold [font-stretch:88%]">{it.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{it.line}</p>

        <dl className="mt-5 grid grid-cols-2 gap-3">
          {it.stats.map((s, j) => (
            <div key={s.label} className="rounded-xl bg-ink-3 px-4 py-3">
              <dd className="display text-[1.9rem] leading-none">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} run={seen} delay={0.2 + j * 0.1} />
              </dd>
              <dt className="mt-1.5 font-mono text-[10px] tracking-[0.1em] text-subtle uppercase">{s.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {it.ran.map((r) => (
            <li key={r} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
              {r}
            </li>
          ))}
        </ul>

        <ul className="theme-dark mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-line bg-ink px-4 py-3">
          {it.partners.map((p) => (
            <li key={p} className="flex h-8 items-center [&_img]:max-h-7">
              <Logo name={p} />
            </li>
          ))}
        </ul>

        {it.href && (
          <Link href={it.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs tracking-[0.12em] text-orange uppercase hover:underline">
            {it.href.startsWith("/case-studies") ? "Read the case study" : "See the event"} <ArrowUpRight className="size-3.5" />
          </Link>
        )}
      </div>
    </motion.li>
  );
}

function OrganicCard() {
  const [ref, seen] = useSeen<HTMLLIElement>();
  const steps = [
    { icon: "github" as const, title: "GitHub marketing", text: "Repo pushes, sharper READMEs, example projects" },
    { icon: "reddit" as const, title: "Reddit marketing", text: "Real conversations where developers pick tools" },
    { icon: "chat" as const, title: "Developer feedback", text: "Docs, onboarding and product input from real devs" },
    { icon: "doc" as const, title: "Content and community", text: "Technical blogs, sessions and community posts" },
  ];
  return (
    <motion.li
      ref={ref}
      className="flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 md:col-span-2 lg:col-span-6"
      initial={{ opacity: 0, y: 40 }}
      animate={seen ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
    >
      <div className="grid flex-1 md:grid-cols-[1fr_1.4fr]">
        <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-teal p-6 text-ink md:p-8">
          <Star aria-hidden className="absolute -top-8 -right-8 size-48 rotate-12 fill-ink/10 stroke-none" />
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono text-xs">06 + 07</p>
              <p className="font-mono text-[11px] tracking-[0.06em] uppercase">Through the quarter</p>
            </div>
            <h3 className="mt-3 font-display text-3xl leading-none font-bold [font-stretch:88%]">Organic developer marketing</h3>
          </div>
          <div>
            <p className="display text-[clamp(3.2rem,6vw,5rem)] leading-none [&_.text-orange]:text-ink">
              <CountUp value={10000} suffix="+" run={seen} />
            </p>
            <p className="mt-2 text-sm text-ink/80">GitHub stars, plus developer feedback, earned the organic way</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {["Pathway", "GraftCode"].map((p) => (
              <li key={p} className="theme-dark flex h-12 items-center rounded-xl bg-ink px-4 [&_img]:max-h-7">
                <Logo name={p} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <ol className="relative space-y-5">
            <motion.span
              aria-hidden
              className="absolute top-4 bottom-4 left-[1.1rem] w-px bg-teal"
              style={{ transformOrigin: "50% 0%" }}
              initial={{ scaleY: 0 }}
              animate={seen ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
            />
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                className="relative flex gap-4"
                initial={{ opacity: 0, x: 20 }}
                animate={seen ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15, ease: EASE }}
              >
                <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-teal text-ink">
                  <ServiceIcon icon={s.icon} className="size-4" />
                </span>
                <span>
                  <span className="block font-display text-lg leading-tight font-bold [font-stretch:90%]">{s.title}</span>
                  <span className="block text-sm text-muted">{s.text}</span>
                </span>
              </motion.li>
            ))}
          </ol>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-ink-3 p-4">
              <p className="display flex items-center gap-2 text-3xl text-teal">
                <Trophy className="size-6" /> Top 3
              </p>
              <p className="mt-1.5 text-xs leading-snug text-muted">Google rankings on global keyword lists</p>
            </div>
            <div className="rounded-xl bg-ink-3 p-4">
              <p className="display flex items-center gap-2 text-3xl text-orange">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-60" />
                  <span className="relative inline-flex size-3 rounded-full bg-orange" />
                </span>
                Live
              </p>
              <p className="mt-1.5 text-xs leading-snug text-muted">Results streamed live for the community</p>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

function Initiatives() {
  return (
    <Section>
      <SectionHead index="04" title={<>Seven <em>initiatives</em></>} intro="What ran, who it ran with, and what came out of it." />
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {initiatives.map((it, i) => (
          <InitiativeCard key={it.name} it={it} i={i} />
        ))}
        <OrganicCard />
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- playbook */

const playbook: { icon: Service["icon"]; title: string; href: string }[] = [
  { icon: "code", title: "Hackathons", href: "/services/hackathons" },
  { icon: "megaphone", title: "Developer marketing", href: "/services/developer-marketing" },
  { icon: "github", title: "GitHub marketing", href: "/services/github-stars" },
  { icon: "reddit", title: "Reddit marketing", href: "/services/reddit-marketing" },
  { icon: "chat", title: "Developer feedback", href: "/services/developer-feedback" },
  { icon: "doc", title: "Technical blogs", href: "/services/technical-writing" },
  { icon: "mic", title: "Sessions and podcasts", href: "/services/podcasts" },
  { icon: "search", title: "SEO and GEO", href: "/services/seo-geo" },
  { icon: "phone", title: "Shorts and reels", href: "/services/shorts-reels" },
  { icon: "stage", title: "Speaker sessions", href: "/services/speaker-sessions" },
];

function Playbook() {
  const [ref, seen] = useSeen<HTMLUListElement>();
  return (
    <Section>
      <SectionHead index="05" title={<>More than <em>hackathons</em></>} intro="A hackathon was the starting point. Around it, we ran the rest of the playbook." />
      <ul ref={ref} className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {playbook.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={seen ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
          >
            <Link href={p.href} className="group flex h-full flex-col gap-6 rounded-[1.25rem] border border-line bg-ink-2 p-5 transition-colors hover:border-orange">
              <span className="flex items-center justify-between">
                <span className={`flex size-10 items-center justify-center rounded-xl ${i % 3 === 0 ? "bg-orange text-ink" : "bg-ink-3 text-paper"} transition-transform group-hover:-rotate-6`}>
                  <ServiceIcon icon={p.icon} className="size-5" />
                </span>
                <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="font-display text-lg leading-tight font-bold [font-stretch:90%]">{p.title}</span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- how we ran it */

const spokes = ["Global AI Hackathon", "Infer-a-thon", "Vibe-a-thon", "HackSmart", "Code Cubicle 6.0", "Pathway", "GraftCode"];
const spokeKind: Kind[] = ["global", "global", "global", "india", "india", "organic", "organic"];

const principles = [
  { title: "One community", text: "Every initiative drew on the same Geek Room builder network." },
  { title: "A lead per partner", text: "One owner on our side for each company's plan, timeline and follow-ups." },
  { title: "One playbook", text: "Platform, designs, promotion, sessions and marketing, refined over 80+ events." },
  { title: "Reporting back", text: "Every partner got a clear wrap-up of what ran and what came out of it." },
];

function HowWeRanIt() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const W = 860;
  const H = 440;
  const cx = W / 2;
  const cy = H / 2;
  const nodes = spokes.map((name, i) => {
    const a = -Math.PI / 2 + (i / spokes.length) * Math.PI * 2;
    return { name, kind: spokeKind[i], x: cx + Math.cos(a) * 270, y: cy + Math.sin(a) * 175 };
  });

  return (
    <Section>
      <SectionHead index="06" title={<>Seven at once, <em>none dropped</em></>} intro="One builder network at the center, one owner per partner around it." />
      <div ref={ref} className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="hidden items-center rounded-[1.5rem] border border-line bg-ink-2 p-4 md:flex">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Seven initiatives connected to the Geek Room community">
            {nodes.map((n, i) => (
              <motion.line
                key={n.name}
                x1={cx}
                y1={cy}
                x2={n.x}
                y2={n.y}
                stroke={kindColor[n.kind]}
                strokeWidth={2}
                strokeDasharray={n.kind === "organic" ? "6 6" : undefined}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={seen ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: EASE }}
              />
            ))}
            <motion.g initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ duration: 0.7, ease: EASE }} style={{ transformOrigin: `${cx}px ${cy}px` }}>
              <circle cx={cx} cy={cy} r={80} fill="#0d0e0c" stroke="var(--orange)" strokeWidth={3} />
              <motion.circle
                cx={cx}
                cy={cy}
                r={80}
                fill="none"
                stroke="var(--orange)"
                strokeWidth={2}
                animate={seen ? { r: [80, 112], opacity: [0.6, 0] } : {}}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              />
              <image href="/images/brand/geek-room-logo-dark.png" x={cx - 52} y={cy - 60} width={104} height={104} />
              <text x={cx} y={cy + 52} textAnchor="middle" fill="var(--orange)" className="font-mono text-[11px] tracking-[0.12em] uppercase">
                community
              </text>
            </motion.g>
            {nodes.map((n, i) => {
              const anchor = Math.abs(n.x - cx) < 40 ? "middle" : n.x < cx ? "end" : "start";
              const dx = anchor === "middle" ? 0 : n.x < cx ? -16 : 16;
              const dy = anchor === "middle" ? (n.y < cy ? -18 : 30) : 5;
              return (
                <motion.g key={n.name} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}>
                  <circle cx={n.x} cy={n.y} r={9} fill={kindColor[n.kind]} stroke="var(--ink-2)" strokeWidth={3} />
                  <text x={n.x + dx} y={n.y + dy} textAnchor={anchor} className="fill-paper font-display text-[17px] font-bold">
                    {n.name}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              className="rounded-[1.25rem] border border-line bg-ink-2 p-5"
              initial={{ opacity: 0, x: 30 }}
              animate={seen ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: EASE }}
            >
              <span aria-hidden className={`block h-1 w-8 rounded-full ${i % 3 === 0 ? "bg-orange" : "bg-teal"}`} />
              <h3 className="mt-3 font-display text-xl font-bold [font-stretch:90%]">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- page */

export default function QuarterInReview() {
  return (
    <>
      <Hero />
      <div className="pt-24 md:pt-32" />
      <PartnerWall />
      <Timeline />
      <Numbers />
      <Initiatives />
      <Playbook />
      <HowWeRanIt />
    </>
  );
}
