import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";

export const alt = "Geek Room case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

/** The preview card: title and services on the left, the square poster (or cover) on the right */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug);
  if (!study) return renderOg({ eyebrow: "Case studies", title: "Geek Room case studies" });
  return renderOg({
    eyebrow: `Case study · ${study.client}`,
    title: study.shortTitle ?? study.title,
    subtitle: study.services.join(" · "),
    image: study.preview ?? study.image,
  });
}
