import { renderOg } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";

export const alt = "Geek Room case study";
export const size = { width: 2400, height: 1260 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug);
  if (!study) return renderOg({ eyebrow: "Case studies", title: "Geek Room case studies" });
  return renderOg({
    eyebrow: `Case study · ${study.client}`,
    title: study.title,
    subtitle: study.services.join(" · "),
    image: study.image,
  });
}
