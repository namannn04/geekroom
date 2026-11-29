import { renderOg } from "@/lib/og";

export const alt = "Geek Room case studies";
export const size = { width: 2400, height: 1260 };
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Case studies",
    title: "Built with our partners",
    subtitle: "Hackathons, content and community campaigns, and what came out of them.",
  });
}
