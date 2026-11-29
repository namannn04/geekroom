import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { caseStudies } from "@/data/caseStudies";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Case studies",
  description: "How Geek Room puts developer products in front of builders: hackathons, content and community campaigns, with the results.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <section className="shell pt-32 pb-24 md:pt-40 md:pb-32">
      <SectionHead
        as="h1"
        index="01"
        title={
          <>
            Case <em>studies</em>
          </>
        }
        intro="What we built with our partners, how we ran it, and what came out of it."
      />

      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {caseStudies.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/case-studies/${c.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-ink-2 transition-colors hover:border-line-strong"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-ink-3">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <Image src={c.logo} alt="" width={36} height={36} className="size-9 rounded-lg bg-paper object-contain p-1" />
                  <span className="label">
                    {c.client} · {c.category}
                  </span>
                </div>
                <h2 className="font-display text-2xl leading-tight font-bold [font-stretch:88%] md:text-3xl">{c.title}</h2>
                <p className="leading-relaxed text-muted">{c.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-xs tracking-[0.12em] text-orange uppercase">
                  Read the case study <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
