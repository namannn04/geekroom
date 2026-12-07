"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Bot, Eye, Gauge, GitPullRequest, Search, Star, Users } from "lucide-react";
import { MarkGithubIcon } from "@primer/octicons-react";
import SectionHead from "@/components/ui/SectionHead";
import Funnel from "@/components/ui/Funnel";
import Reveal from "@/components/ui/Reveal";
import VideoCard from "@/components/services/VideoCard";
import { CountUp, EASE, flag, Logo, Section, useSeen } from "@/components/case-studies/kit";
import type { CaseStudy } from "@/data/caseStudies";

/*
 * Bifrost (by Maxim AI) x Global AI Hackathon, Oct – Nov 2026.
 * Copy and numbers come from the case study data; schedule from the event page;
 * Bifrost's providers and features from its public README.
 */

/** "3,000+" -> 3000 and "+", "10K+" -> 10 and "K+" */
const parse = (v: string) => {
  const m = v.match(/^([\d,.]+)(.*)$/);
  return m ? { value: Number(m[1].replace(/,/g, "")), suffix: m[2] } : { value: 0, suffix: v };
};
const result = (study: CaseStudy, label: RegExp) => study.results.find((r) => label.test(r.label));

/* ---------------------------------------------------------------- hero */

function Hero({ study }: { study: CaseStudy }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const kpis = [/Registrations/, /Projects/, /Countries/, /GitHub stars/].map((re) => result(study, re)).filter(Boolean) as CaseStudy["results"];
  const countries = result(study, /Countries/);

  return (
    <section className="shell pt-32 md:pt-40">
      <Link href="/case-studies" className="btn-ghost mb-10 !py-2">
        <ArrowLeft className="size-3.5" /> All case studies
      </Link>
      <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Image src={study.logo} alt={`${study.client} logo`} width={72} height={72} priority className="size-14 rounded-xl bg-paper object-contain p-1.5 md:size-16" />
            <p className="label">Case study · {study.category}</p>
          </motion.div>
          <motion.h1
            className="display mt-8 text-[clamp(2.6rem,7vw,6rem)] lg:text-[clamp(2.8rem,4.6vw,4.75rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            {study.title}
          </motion.h1>
          <motion.p
            className="mt-8 max-w-[42rem] text-lg leading-relaxed text-muted md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          >
            {study.summary}
          </motion.p>
          {study.links && (
            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              animate={seen ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {study.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn-primary" : "btn-ghost"}>
                  {l.label} <ArrowUpRight className="size-4" />
                </a>
              ))}
            </motion.div>
          )}
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
          animate={seen ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-ink-3">
            <Image src="/images/events/global-ai-hackathon.webp" alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          {countries && (
            <motion.div
              className="absolute -top-5 -left-3 rounded-2xl bg-orange px-4 py-3 text-ink shadow-xl md:-left-6"
              initial={{ opacity: 0, y: 20, rotate: -6 }}
              animate={seen ? { opacity: 1, y: 0, rotate: -4 } : {}}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            >
              <p className="display text-3xl leading-none [&_.text-orange]:text-ink">
                <CountUp {...parse(countries.value)} run={seen} delay={0.7} />
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.1em] uppercase">countries</p>
            </motion.div>
          )}
          <motion.div
            className="absolute -right-2 -bottom-5 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-ink px-4 py-2.5 shadow-xl md:-right-5"
            initial={{ opacity: 0, y: 20 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-orange" />
            </span>
            <span className="font-mono text-xs tracking-[0.08em] uppercase">Streamed live on YouTube</span>
          </motion.div>
        </motion.div>
      </div>

      <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.li
            key={k.label}
            className={`rounded-[1.25rem] p-6 md:p-7 ${i === 0 ? "bg-orange text-ink" : "border border-line bg-ink-2"}`}
            initial={{ opacity: 0, y: 30 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: EASE }}
          >
            <p className={`display text-[clamp(2.4rem,4.2vw,3.6rem)] ${i === 0 ? "[&_.text-orange]:text-ink" : ""}`}>
              <CountUp {...parse(k.value)} run={seen} delay={0.5 + i * 0.1} />
            </p>
            <p className={`mt-2 text-sm leading-snug ${i === 0 ? "text-ink/80" : "text-muted"}`}>{k.label}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- what Bifrost is */

const providers = ["OpenAI", "Anthropic", "AWS Bedrock", "Google Vertex", "Azure", "Mistral", "Groq"];
const features = ["Automatic failover", "Load balancing", "Semantic caching", "Governance"];

function Gateway() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const W = 640;
  const H = 420;
  const app = { x: 70, y: H / 2 };
  const hub = { x: 300, y: H / 2 };
  const rows = providers.length + 1;
  const outs = Array.from({ length: rows }, (_, i) => ({ x: 520, y: 34 + (i * (H - 68)) / (rows - 1) }));
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x},${a.y} C${(a.x + b.x) / 2},${a.y} ${(a.x + b.x) / 2},${b.y} ${b.x},${b.y}`;

  return (
    <div ref={ref} className="theme-dark rounded-[1.5rem] border border-line bg-ink p-4 md:p-6">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Your app sends one OpenAI-compatible request to Bifrost, which routes it across 23+ model providers">
        {/* app -> hub */}
        <motion.path
          d={`M${app.x + 48},${app.y} L${hub.x - 62},${hub.y}`}
          stroke="var(--orange)"
          strokeWidth={2.5}
          fill="none"
          initial={{ pathLength: 0 }}
          animate={seen ? { pathLength: 1 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        />
        {seen && (
          <motion.circle r={5} fill="var(--orange)" cy={app.y} animate={{ cx: [app.x + 48, hub.x - 62] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
        )}
        {/* hub -> providers */}
        {outs.map((o, i) => (
          <g key={i}>
            <motion.path
              id={`route-${i}`}
              d={curve({ x: hub.x + 62, y: hub.y }, { x: o.x - 8, y: o.y })}
              stroke="var(--teal)"
              strokeOpacity={0.55}
              strokeWidth={1.5}
              fill="none"
              initial={{ pathLength: 0 }}
              animate={seen ? { pathLength: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.06, ease: EASE }}
            />
            {seen && (
              <circle r={3.5} fill="var(--teal)">
                <animateMotion dur={`${1.6 + (i % 3) * 0.35}s`} begin={`${1.4 + i * 0.25}s`} repeatCount="indefinite" path={curve({ x: hub.x + 62, y: hub.y }, { x: o.x - 8, y: o.y })} />
              </circle>
            )}
          </g>
        ))}

        {/* app node */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, ease: EASE }}>
          <rect x={app.x - 48} y={app.y - 30} width={96} height={60} rx={14} fill="var(--ink-3)" stroke="var(--line-strong)" />
          <text x={app.x} y={app.y - 2} textAnchor="middle" fill="var(--paper)" className="font-display text-[15px] font-bold">
            Your app
          </text>
          <text x={app.x} y={app.y + 16} textAnchor="middle" fill="var(--subtle)" className="font-mono text-[9px]">
            one API call
          </text>
        </motion.g>

        {/* Bifrost hub */}
        <motion.g initial={{ scale: 0 }} animate={seen ? { scale: 1 } : {}} transition={{ duration: 0.7, delay: 0.3, ease: EASE }} style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}>
          <motion.circle
            cx={hub.x}
            cy={hub.y}
            r={62}
            fill="none"
            stroke="var(--orange)"
            strokeWidth={2}
            animate={seen ? { r: [62, 92], opacity: [0.5, 0] } : {}}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
          <circle cx={hub.x} cy={hub.y} r={62} fill="var(--ink-2)" stroke="var(--orange)" strokeWidth={2.5} />
          <image href="/images/partners/bifrost.png" x={hub.x - 22} y={hub.y - 36} width={44} height={44} />
          <text x={hub.x} y={hub.y + 26} textAnchor="middle" fill="var(--paper)" className="font-display text-[16px] font-extrabold uppercase">
            Bifrost
          </text>
        </motion.g>

        {/* providers */}
        {outs.map((o, i) => {
          const last = i === outs.length - 1;
          const label = last ? `+${23 - providers.length} more` : providers[i];
          return (
            <motion.g key={label} initial={{ opacity: 0, x: 16 }} animate={seen ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.9 + i * 0.07, ease: EASE }}>
              <rect x={o.x - 8} y={o.y - 15} width={118} height={30} rx={15} fill={last ? "var(--orange)" : "var(--ink-3)"} stroke={last ? "none" : "var(--line-strong)"} />
              <text x={o.x + 51} y={o.y + 4.5} textAnchor="middle" fill={last ? "#0d0e0c" : "var(--paper)"} className="text-[12px] font-semibold">
                {label}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <ul className="mt-2 flex flex-wrap justify-center gap-2">
        {features.map((f, i) => (
          <motion.li
            key={f}
            className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-muted"
            initial={{ opacity: 0, y: 10 }}
            animate={seen ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.4 + i * 0.1, ease: EASE }}
          >
            {f}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function Challenge({ study }: { study: CaseStudy }) {
  return (
    <Section className="pt-24 md:pt-32">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHead size="sm" index="01" title={<>The <em>challenge</em></>} />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            {study.challenge.map((p, i) => (
              <Reveal key={p} delay={0.1 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <p className="label mb-3">What builders got their hands on</p>
          <Gateway />
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- timeline */

const milestones = [
  { date: "9 Oct", title: "Hackathon opens", text: "Registration and team formation, worldwide" },
  { date: "1 Nov", title: "Problem statements live", text: "Three themes designed with Bifrost" },
  { date: "15 Nov", title: "Prototypes due", text: "Two-week build window closes" },
  { date: "29 Nov", title: "Final judging", text: "Bifrost track pitched live on YouTube", live: true },
];

function Timeline() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Section>
      <SectionHead index="02" title={<>Seven weeks, <em>start to finish</em></>} intro="A fully virtual hackathon, 9 October to 29 November 2026." />
      <div ref={ref} className="relative mt-14">
        <div className="absolute top-[1.35rem] right-0 left-0 hidden h-0.5 bg-line md:block" />
        <motion.div
          className="absolute top-[1.35rem] left-0 hidden h-0.5 w-full bg-orange md:block"
          style={{ transformOrigin: "0% 50%" }}
          initial={{ scaleX: 0 }}
          animate={seen ? { scaleX: 1 } : {}}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <ol className="grid gap-6 md:grid-cols-4">
          {milestones.map((m, i) => (
            <motion.li
              key={m.title}
              className="relative flex gap-4 md:block"
              initial={{ opacity: 0, y: 24 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.3, ease: EASE }}
            >
              <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-orange bg-ink font-mono text-xs text-orange">
                {m.live ? (
                  <span className="relative flex size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange opacity-70" />
                    <span className="relative inline-flex size-3 rounded-full bg-orange" />
                  </span>
                ) : (
                  String(i + 1).padStart(2, "0")
                )}
              </span>
              <div className="md:mt-6">
                <p className="display text-3xl text-orange">{m.date}</p>
                <p className="mt-2 font-display text-xl font-bold [font-stretch:90%]">{m.title}</p>
                <p className="mt-1 text-sm text-muted">{m.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
      <Reveal className="mt-10 flex flex-wrap gap-2">
        {["Open to every country", "Teams of 1–4", "$11.5K prize pool", "Discord for support and team formation"].map((c) => (
          <span key={c} className="rounded-full border border-line bg-ink-2 px-4 py-2 text-sm">
            {c}
          </span>
        ))}
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------- problem statements */

const themes = [
  { icon: Bot, title: "A coding agent on the fewest tokens", text: "Finishes real tasks while surviving provider outages and enforcing spend limits.", partners: ["Bifrost by Maxim AI"] },
  { icon: Gauge, title: "A benchmarking platform for AI agents", text: "A platform for benchmarking AI agents.", partners: ["Bifrost by Maxim AI"] },
  { icon: GitPullRequest, title: "Extend the gateway itself", text: "A plugin, provider integration or feature worth sending upstream to the open-source repo.", partners: ["Bifrost by Maxim AI"] },
  { icon: Search, title: "Joint challenge with Tavily", text: "Build with both Bifrost and Tavily's web search for agents.", partners: ["Bifrost by Maxim AI", "Tavily"] },
];

function Themes() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <Section>
      <SectionHead index="03" title={<>Problems built <em>around Bifrost</em></>} intro="Half the hackathon's themes were designed with the Bifrost team, so every project in them ran through the gateway." />
      <div ref={ref} className="mt-12 grid gap-4 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="flex flex-col justify-between gap-8 rounded-[1.5rem] bg-orange p-6 text-ink md:p-8">
          <p className="font-mono text-xs tracking-[0.1em] uppercase">Hackathon themes</p>
          <div>
            <p className="display text-[clamp(4rem,9vw,7rem)] leading-none">3 of 6</p>
            <p className="mt-2">designed with Bifrost, plus a joint challenge with Tavily</p>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <motion.span
                key={i}
                className={`aspect-square rounded-lg ${i < 3 ? "bg-ink" : "border-2 border-ink/30"}`}
                initial={{ scale: 0, rotate: -20 }}
                animate={seen ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: EASE }}
              />
            ))}
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {themes.map((t, i) => (
            <motion.li
              key={t.title}
              className="group flex flex-col rounded-[1.5rem] border border-line bg-ink-2 p-6 transition-colors hover:border-orange"
              initial={{ opacity: 0, y: 30 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: EASE }}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-ink-3 text-orange transition-transform group-hover:-rotate-6">
                <t.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-xl leading-tight font-bold [font-stretch:90%]">{t.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t.text}</p>
              <span className="theme-dark mt-5 inline-flex w-fit items-center gap-4 rounded-xl bg-ink px-3 py-2 [&_img]:max-h-5 [&_.size-6]:size-5">
                {t.partners.map((p) => (
                  <Logo key={p} name={p} />
                ))}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- results */

const finalistsFrom = ["Philippines", "United States", "Canada", "Europe"];

function Results({ study }: { study: CaseStudy }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const funnel = [/Registrations/, /Teams/, /Projects/]
    .map((re) => result(study, re))
    .filter(Boolean)
    .map((r) => {
      const { value, suffix } = parse(r!.value);
      return { value, suffix, label: r!.label };
    });
  const stars = result(study, /GitHub stars/);
  const countries = result(study, /Countries/);
  const impressions = result(study, /Impressions/);

  return (
    <Section>
      <SectionHead index="04" title={<>The <em>results</em></>} intro={study.impact} />
      <div ref={ref} className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <Reveal className="rounded-[1.5rem] border border-line bg-ink-2 p-6 md:p-8">
          <p className="label mb-6">From sign-up to shipped project</p>
          <Funnel stages={funnel} />
        </Reveal>

        <div className="grid gap-4">
          {stars && (
            <motion.div
              className="relative overflow-hidden rounded-[1.5rem] bg-paper p-6 text-ink md:p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="absolute text-orange"
                  style={{ right: `${8 + i * 9}%`, top: `${14 + (i % 2) * 34}%` }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={seen ? { opacity: [0, 1, 0.6], scale: [0, 1.2, 1], rotate: [0, 20, 0] } : {}}
                  transition={{ duration: 1, delay: 1.2 + i * 0.15 }}
                >
                  <Star className="size-5 fill-current" />
                </motion.span>
              ))}
              <MarkGithubIcon className="size-7" />
              <p className="display mt-4 text-[clamp(3.5rem,7vw,5.5rem)] leading-none">
                <CountUp {...parse(stars.value)} run={seen} />
              </p>
              <p className="mt-2 text-ink/75">{stars.label}</p>
            </motion.div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {countries && (
              <motion.div
                className="rounded-[1.5rem] border border-line bg-ink-2 p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={seen ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              >
                <p className="display text-5xl">
                  <CountUp {...parse(countries.value)} run={seen} delay={0.2} />
                </p>
                <p className="mt-1 text-sm text-muted">{countries.label}</p>
                <p className="mt-5 font-mono text-[10px] tracking-[0.1em] text-subtle uppercase">Finalists pitched from</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {finalistsFrom.map((c, i) => (
                    <motion.li
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink px-2.5 py-1 text-xs"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={seen ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.8 + i * 0.1, ease: EASE }}
                    >
                      <span className="text-base leading-none">{flag(c)}</span> {c}
                    </motion.li>
                  ))}
                  <li className="px-1 py-1 text-xs text-subtle">and beyond</li>
                </ul>
              </motion.div>
            )}
            <div className="grid gap-4">
              {impressions && (
                <motion.div
                  className="rounded-[1.5rem] border border-line bg-ink-2 p-6"
                  initial={{ opacity: 0, y: 30 }}
                  animate={seen ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                >
                  <Eye className="size-5 text-teal" />
                  <p className="display mt-3 text-4xl">
                    <CountUp {...parse(impressions.value)} run={seen} delay={0.3} />
                  </p>
                  <p className="mt-1 text-sm text-muted">{impressions.label}</p>
                </motion.div>
              )}
              <motion.div
                className="rounded-[1.5rem] border border-line bg-ink-2 p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={seen ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              >
                <Users className="size-5 text-teal" />
                <p className="display mt-3 text-4xl">
                  1–<CountUp value={4} run={seen} delay={0.4} />
                </p>
                <p className="mt-1 text-sm text-muted">Builders per team</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- livestreams */

function Livestreams({ study }: { study: CaseStudy }) {
  if (!study.videos) return null;
  return (
    <Section>
      <SectionHead index="05" title={<>Watch it <em>live</em></>} intro="The workshop and the final judging, recorded in full." />
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {study.videos.map((v, i) => (
          <motion.li
            key={v.href}
            className="relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
          >
              <a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.title} on YouTube`} className="block transition-transform duration-500 hover:-translate-y-1">
                <VideoCard src={v.image} title={v.title} meta={v.meta} duration={v.duration} />
              </a>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- quote */

function Quote({ study }: { study: CaseStudy }) {
  const [ref, seen] = useSeen<HTMLElement>();
  if (!study.quote) return null;
  const words = study.quote.text.split(" ");
  return (
    <Section>
      <figure ref={ref} className="relative overflow-hidden rounded-[1.75rem] bg-paper p-8 text-ink md:p-12">
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1.5 bg-orange"
          style={{ transformOrigin: "0% 50%" }}
          initial={{ scaleX: 0 }}
          animate={seen ? { scaleX: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
        />
        <motion.span
          aria-hidden
          className="absolute -top-6 right-6 font-display text-[12rem] leading-none text-orange/20 md:right-12"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={seen ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: EASE }}
        >
          &rdquo;
        </motion.span>
        <blockquote className="relative font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.15] font-bold [font-stretch:88%]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0.12, y: 8 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.035 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-6">
          {study.quote.image && <Image src={study.quote.image} alt="" width={112} height={112} className="size-14 shrink-0 rounded-full object-cover" />}
          <span>
            <span className="block font-display text-lg leading-tight font-extrabold uppercase [font-stretch:80%]">{study.quote.name}</span>
            <span className="mt-1 block font-mono text-xs tracking-[0.04em] text-ink/65">{study.quote.role}</span>
          </span>
        </figcaption>
      </figure>
    </Section>
  );
}

/* ---------------------------------------------------------------- page */

export default function BifrostStory({ study }: { study: CaseStudy }) {
  return (
    <>
      <Hero study={study} />
      <Challenge study={study} />
      <Timeline />
      <Themes />
      <Results study={study} />
      <Livestreams study={study} />
      <Quote study={study} />
    </>
  );
}
