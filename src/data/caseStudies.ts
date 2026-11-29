/**
 * Case studies: partner campaigns we've run, told as challenge → what we did → results.
 * Bifrost is a first draft; its copy and numbers are placeholders to be edited.
 */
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
  challenge: string[];
  approach: { title: string; text: string; link?: { href: string; label: string } }[];
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string; image?: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bifrost",
    client: "Bifrost (by Maxim AI)",
    logo: "/images/partners/bifrost.png",
    category: "Hackathon + content",
    title: "Putting Bifrost in front of AI builders worldwide",
    summary:
      "We made Bifrost, Maxim AI's open-source AI gateway, the title partner of our Global AI Hackathon and paired it with a long-form podcast, so developers met the product by building with it.",
    services: ["Hackathons", "Podcasts & YouTube", "Community"],
    date: "Oct – Nov 2026",
    image: "/images/events/global-ai-hackathon.webp",
    challenge: [
      "Bifrost is a gateway for managing and routing requests across AI models. The team wanted developers to try it in real projects, not just read about it.",
      "They needed a way to reach AI builders across countries, get hands-on usage, and leave behind content that keeps explaining the product after the campaign ends.",
    ],
    approach: [
      {
        title: "Global AI Hackathon, title partner",
        text: "A fully virtual hackathon open to builders from any country, with Bifrost as title partner. Teams of 1–4 built working AI prototypes over a two-week window, with an $11.5K prize pool.",
        link: { href: "/event/global-ai-hackathon", label: "See the event" },
      },
      {
        title: "Build with Bifrost podcast",
        text: "A 1 hour 7 minute episode hosted by Akshay Sharma with Bifrost's founding and GTM engineers, covering why one gateway for every model matters.",
        link: { href: "/services/podcasts", label: "Podcasts & YouTube" },
      },
      {
        title: "Community amplification",
        text: "Launch posts, reminders and highlights across Geek Room's channels kept the hackathon and the episode in front of our builder community from registration to judging.",
      },
    ],
    results: [
      { value: "Global", label: "Open to builders in any country" },
      { value: "$11.5K", label: "Prize pool" },
      { value: "1:07:01", label: "Long-form podcast episode" },
      { value: "2 weeks", label: "Hands-on build window" },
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
