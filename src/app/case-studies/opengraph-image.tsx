import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { caseStudies } from "@/data/caseStudies";

export const alt = "Geek Room case studies";
export const size = ogSize;
export const contentType = ogContentType;

/** The list page's preview: the case study posters fanned out beside the title */
export default function Image() {
  return renderOg({
    eyebrow: "Case studies",
    title: "Built with our partners",
    subtitle: "Hackathons, developer marketing and livestreams, with the results.",
    stack: caseStudies.map((c) => c.preview).filter((p): p is string => Boolean(p)),
  });
}
