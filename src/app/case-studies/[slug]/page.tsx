import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import VideoCard from "@/components/services/VideoCard";
import QuarterInReview from "@/components/case-studies/QuarterInReview";
import BifrostStory from "@/components/case-studies/BifrostStory";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({ title: `${study.client} case study`, description: study.summary, path: `/case-studies/${study.slug}` });
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  // Studies with a bespoke, visual layout
  if (study.slug === "seven-initiatives-one-quarter") {
    return (
      <>
        <QuarterInReview />
        <ClosingCta />
      </>
    );
  }
  if (study.slug === "bifrost") {
    return (
      <>
        <BifrostStory study={study} />
        <ClosingCta />
      </>
    );
  }

  const meta = [
    { label: "Client", value: study.client },
    { label: "When", value: study.date },
    { label: "Services", value: study.services.join(", ") },
  ];

  return (
    <>
      <section className="shell pt-32 md:pt-40">
        <Link href="/case-studies" className="btn-ghost mb-10 !py-2">
          <ArrowLeft className="size-3.5" /> All case studies
        </Link>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <div className="flex items-center gap-4">
              <Image src={study.logo} alt={`${study.client} logo`} width={72} height={72} priority className="size-14 rounded-xl bg-paper object-contain p-1.5 md:size-16" />
              <p className="label">Case study · {study.category}</p>
            </div>
            <h1 className="display mt-8 text-[clamp(2.6rem,7vw,6rem)] lg:text-[clamp(2.8rem,4.6vw,4.75rem)]">{study.title}</h1>
            <p className="mt-8 max-w-[42rem] text-lg leading-relaxed text-muted md:text-xl">{study.summary}</p>
            {study.links && (
              <div className="mt-10 flex flex-wrap gap-3">
                {study.links.map((l, i) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? "btn-primary" : "btn-ghost"}>
                    {l.label} <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-ink-3">
            <Image src={study.image} alt="" fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>

        <dl className="mt-14 grid border-t border-l border-line sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.label} className="border-r border-b border-line p-5">
              <dt className="label">{m.label}</dt>
              <dd className="mt-2 text-paper">{m.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHead size="sm" index="01" title={<>The <em>challenge</em></>} />
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {study.challenge.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="shell grid gap-12 pb-24 md:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHead size="sm" index="02" title={<>What we <em>did</em></>} />
        <ol className="grid gap-4">
          {study.approach.map((a, i) => (
            <li key={a.title} className="rounded-[1.25rem] border border-line bg-ink-2 p-6 md:p-8">
              <p className="font-mono text-xs text-orange">0{i + 1}</p>
              <h3 className="mt-4 font-display text-2xl font-bold [font-stretch:90%]">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              {a.link && (
                <Link
                  href={a.link.href}
                  {...(a.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-orange uppercase hover:underline"
                >
                  {a.link.label} <ArrowUpRight className="size-3.5" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      {study.operatingModel && (
        <section className="shell grid gap-12 pb-24 md:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHead size="sm" index="03" title={<>How we <em>ran it</em></>} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {study.operatingModel.map((m, i) => (
              <li key={m.title} className="rounded-[1.25rem] border border-line bg-ink-2 p-6 md:p-8">
                <span aria-hidden className={`block h-1 w-8 rounded-full ${i % 3 === 0 ? "bg-orange" : "bg-teal"}`} />
                <h3 className="mt-4 font-display text-2xl font-bold [font-stretch:90%]">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{m.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="shell pb-24 md:pb-32">
        <SectionHead index={study.operatingModel ? "04" : "03"} title={<>The <em>results</em></>} intro={study.impact} />
        <ul className={`mt-14 grid border-t border-l border-line sm:grid-cols-2 ${study.results.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {study.results.map((r) => (
            <li key={r.label} className="border-r border-b border-line p-6 md:p-8">
              <p className="display text-[clamp(2.4rem,4vw,3.5rem)] text-orange">{r.value}</p>
              <p className="mt-3 text-muted">{r.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {study.videos && (
        <section className="shell pb-24 md:pb-32">
          <SectionHead index={study.operatingModel ? "05" : "04"} title={<>Watch it <em>live</em></>} intro="The livestreams from the campaign, recorded in full." />
          <ul className="mt-14 grid gap-4 md:grid-cols-2">
            {study.videos.map((v) => (
              <li key={v.href}>
                <a href={v.href} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.title} on YouTube`} className="block">
                  <VideoCard src={v.image} title={v.title} meta={v.meta} duration={v.duration} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {study.quote && (
        <section className="shell pb-24 md:pb-32">
          <figure className="relative overflow-hidden rounded-[1.75rem] bg-paper p-8 text-ink md:p-12">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-orange" />
            <blockquote className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.15] font-bold [font-stretch:88%]">
              <span className="text-orange">&ldquo;</span>
              {study.quote.text}
              <span className="text-orange">&rdquo;</span>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/15 pt-6">
              {study.quote.image && (
                <Image src={study.quote.image} alt="" width={112} height={112} className="size-14 shrink-0 rounded-full object-cover" />
              )}
              <span>
                <span className="block font-display text-lg leading-tight font-extrabold uppercase [font-stretch:80%]">{study.quote.name}</span>
                <span className="mt-1 block font-mono text-xs tracking-[0.04em] text-ink/65">{study.quote.role}</span>
              </span>
            </figcaption>
          </figure>
        </section>
      )}

      <ClosingCta />
    </>
  );
}

function ClosingCta() {
  return (
    <section className="shell pb-24 md:pb-32">
      <div className="rounded-[1.75rem] bg-orange p-8 text-ink md:p-12">
        <p className="display text-[clamp(2rem,5vw,4rem)]">Want results like these?</p>
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed">
          Tell us about your product and the developers you want to reach. We&apos;ll put together a plan.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-paper hover:bg-ink-3">
            Book a call <ArrowUpRight className="size-4" />
          </a>
          <Link href="/services" className="btn border border-ink/30 hover:bg-ink/10">
            See our services <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
