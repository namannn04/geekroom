/**
 * Case studies: partner campaigns we've run, told as challenge → what we did → results.
 */
type Link = { href: string; label: string; external?: boolean };

export type CaseStudy = {
  slug: string;
  client: string;
  logo: string;
  /** Short label for the kind of work, shown above the title */
  category: string;
  title: string;
  summary: string;
  services: string[];
  date: string;
  image: string;
  /** Buttons under the summary, e.g. the event platform or the product's repo */
  links?: Link[];
  challenge: string[];
  approach: { title: string; text: string; link?: Link }[];
  /** One or two lines introducing the numbers */
  impact?: string;
  results: { value: string; label: string }[];
  videos?: { title: string; href: string; image: string; duration: string; meta: string }[];
  quote?: { text: string; name: string; role: string; image?: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bifrost",
    client: "Bifrost (by Maxim AI)",
    logo: "/images/partners/bifrost.png",
    category: "Global hackathon + livestreams",
    title: "Bifrost crossed 10K GitHub stars with builders from 63+ countries",
    summary:
      "Bifrost is Maxim AI's open-source AI gateway: one OpenAI-compatible API across 23+ model providers, with failover, load balancing, semantic caching and governance built in. As title partner of Geek Room's Global AI Hackathon, it landed in the hands of 3,000+ builders worldwide, who shipped 450+ projects on it.",
    services: ["Hackathons", "Livestreams", "Community"],
    date: "Oct – Nov 2026",
    image: "/images/events/global-ai-hackathon.webp",
    links: [
      { href: "https://hackculture.io/hackathons/ai-global-hackathon", label: "Hackathon on HackCulture", external: true },
      { href: "https://github.com/maximhq/bifrost", label: "Bifrost on GitHub", external: true },
    ],
    challenge: [
      "An AI gateway is infrastructure. Its value shows up when real agents hit real provider outages, real token bills and real spend limits, so the Bifrost team didn't want developers to just read about it. They wanted them to build with it.",
      "And they wanted that to happen globally: builders across countries and time zones, not one city or one campus, with the open-source repository as the place everyone landed.",
    ],
    approach: [
      {
        title: "A fully virtual, global AI hackathon",
        text: "We ran the Global AI Hackathon on HackCulture from 9 October to 29 November 2026, open to anyone in any country, in teams of 1–4, with an $11.5K prize pool. Discord carried announcements, support and team formation.",
        link: { href: "/event/global-ai-hackathon", label: "See the event" },
      },
      {
        title: "Problem statements built around Bifrost",
        text: "Three of the six themes were designed with the Bifrost team: a coding agent that finishes real tasks on the fewest tokens while surviving provider outages and enforcing spend limits, a benchmarking platform for AI agents, and extending the open-source gateway itself with a plugin, provider integration or feature worth sending upstream. A joint challenge with Tavily used both.",
      },
      {
        title: "Build with Bifrost, live",
        text: "A one-hour workshop livestream with Bifrost's founding and GTM engineers walked teams through the gateway, so they could go from setup to building in a single session.",
      },
      {
        title: "Final judging, streamed live",
        text: "The top teams of the Bifrost track pitched to the judges live on YouTube, presenting from the Philippines, the USA, Canada, Europe and beyond, in a three-hour final round anyone could watch.",
      },
    ],
    impact:
      "The hackathon turned into a global marketing push for Bifrost. Builders from every time zone built on it, and the repository crossed 10,000 GitHub stars during the event.",
    results: [
      { value: "3,000+", label: "Registrations" },
      { value: "1,700+", label: "Teams formed" },
      { value: "450+", label: "Projects submitted" },
      { value: "63+", label: "Countries represented" },
      { value: "10K+", label: "GitHub stars crossed on the Bifrost repo" },
      { value: "27K+", label: "Impressions on the hackathon page" },
    ],
    videos: [
      {
        title: "Build with Bifrost Workshop",
        href: "https://www.youtube.com/live/_SHK3mYvi4A",
        image: "/images/case-studies/bifrost-workshop.jpg",
        duration: "1:07:01",
        meta: "YouTube · Live",
      },
      {
        title: "Bifrost Track Final Round Judging",
        href: "https://www.youtube.com/live/lmWkCwjzphc",
        image: "/images/case-studies/bifrost-judging.jpg",
        duration: "2:59:30",
        meta: "YouTube · Live",
      },
    ],
    quote: {
      text: "Partnering with Geek Room for our hackathon was a fantastic experience. They handled the entire execution seamlessly, stayed open to feedback at every step, and were super responsive throughout.",
      name: "Swapnoneel Saha",
      role: "GTM Engineer, Bifrost (by Maxim AI)",
      image: "/images/testimonials/swapnoneel-saha.jpg",
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
