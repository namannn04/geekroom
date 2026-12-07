import { ogContentType, ogSize, poster, renderOg } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";

/** X shows wide cards, so studies with posters get the wide poster there instead of the square one. */
type Params = { slug: string } | Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateImageMetadata({ params }: { params: Params }) {
  const study = getCaseStudy((await params).slug);
  const alt = study ? `${study.title}: a Geek Room case study` : "Geek Room case study";
  if (study?.social) return [{ id: "wide", alt, size: { width: 1920, height: 1080 }, contentType: "image/jpeg" }];
  return [{ id: "card", alt, size: ogSize, contentType: ogContentType }];
}

export default async function Image({ params }: { params: Params }) {
  const study = getCaseStudy((await params).slug);
  if (!study) return renderOg({ eyebrow: "Case studies", title: "Geek Room case studies" });
  if (study.social) return poster(study.social.wide);
  return renderOg({
    eyebrow: `Case study · ${study.client}`,
    title: study.title,
    subtitle: study.services.join(" · "),
    image: study.image,
  });
}
