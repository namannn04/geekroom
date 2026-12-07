import { ogContentType, ogSize, poster, renderOg } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";

/**
 * Open Graph preview for a case study. Studies with posters get the square one, so
 * square previews (WhatsApp, iMessage, LinkedIn on mobile) show the whole poster
 * instead of cropping a wide card. The rest get the generated wide card.
 */
type Params = { slug: string } | Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateImageMetadata({ params }: { params: Params }) {
  const study = getCaseStudy((await params).slug);
  const alt = study ? `${study.title}: a Geek Room case study` : "Geek Room case study";
  if (study?.social) return [{ id: "square", alt, size: { width: 1080, height: 1080 }, contentType: "image/jpeg" }];
  return [{ id: "card", alt, size: ogSize, contentType: ogContentType }];
}

export default async function Image({ params }: { params: Params }) {
  const study = getCaseStudy((await params).slug);
  if (!study) return renderOg({ eyebrow: "Case studies", title: "Geek Room case studies" });
  if (study.social) return poster(study.social.square);
  return renderOg({
    eyebrow: `Case study · ${study.client}`,
    title: study.title,
    subtitle: study.services.join(" · "),
    image: study.image,
  });
}
