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
  /** Cover image on the case studies list (and the page, unless a bespoke layout picks its own) */
  image: string;
  /** Shorter title for the link-preview card, when the full one would be cut off */
  shortTitle?: string;
  /** Square poster for the link-preview card, so the whole poster shows instead of a cropped cover */
  preview?: string;
  /** Buttons under the summary, e.g. the event platform or the product's repo */
  links?: Link[];
  challenge: string[];
  approach: { title: string; text: string; link?: Link }[];
  /** One or two lines introducing the numbers */
  impact?: string;
  results: { value: string; label: string }[];
  videos?: { title: string; href: string; image: string; duration: string; meta: string }[];
  /** Optional "How we ran it" section: the operating model behind the work */
  operatingModel?: { title: string; text: string }[];
  quote?: { text: string; name: string; role: string; image?: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "seven-initiatives-one-quarter",
    client: "14 partner companies",
    logo: "/images/brand/geek-room-badge.png",
    category: "Quarter in review",
    title: "Seven initiatives, one quarter, none dropped",
    summary:
      "In one quarter we ran seven developer growth programs for 14 companies at the same time: global build challenges, flagship hackathons across India and organic developer marketing. Here is what ran and how we kept all seven on track.",
    services: ["Hackathons", "Developer marketing", "GitHub & Reddit marketing", "Developer feedback", "Content"],
    date: "Oct – Dec 2026",
    image: "/images/case-studies/quarter-in-review-poster.webp",
    preview: "/images/case-studies/quarter-in-review-poster-square.jpg",
    challenge: [
      "Fourteen partner companies each wanted their own program this quarter, and each wanted it live now. Some needed builders from around the world using their product, some needed reach across India, and some needed developers to find and star their repos.",
      "Running seven initiatives in parallel usually means something slips: a partner gets less attention, promotion runs late, or the wrap-up never arrives. The goal was to run all seven at full quality, with each partner getting the same care as if they were the only one.",
    ],
    approach: [
      {
        title: "Global AI Hackathon",
        text: "Our widest reach this quarter: 3,000 builders registered from 65+ countries. Bifrost (by Maxim AI) was title partner, with Tavily, Omnidimension and Pathway alongside.",
        link: { href: "/event/global-ai-hackathon", label: "See the event" },
      },
      {
        title: "Infer-a-thon",
        text: "An AI build challenge with partner-led tracks, so every project put the partners' tools to work. 1,500+ registrations from 40+ countries, with Superlinked and Lungoor Notes.",
        link: { href: "/event/infer-a-thon", label: "See the event" },
      },
      {
        title: "Vibe-a-thon",
        text: "Builders from 20+ countries vibe-coded real products with AI tools on 2nd Brain Labs' platform.",
        link: { href: "/event/vibeathon-2nd-brain-labs", label: "See the event" },
      },
      {
        title: "HackSmart",
        text: "Working professionals and students from all around India building together at one event, with Battery Smart and AWS. 4,000 registrations.",
        link: { href: "/event/hacksmart-2", label: "See the event" },
      },
      {
        title: "Code Cubicle 6.0",
        text: "The sixth edition of our hackathon series, with builders from all over India at every level of experience. 4,000 registrations, with Wayzyy, Qdrant, Cloudinary and n8n.",
        link: { href: "/event/cc6.0", label: "See the event" },
      },
      {
        title: "Organic developer marketing for Pathway",
        text: "GitHub marketing, Reddit conversations, developer feedback and technical content that kept Pathway in front of builders and earned stars the organic way.",
        link: { href: "/services/github-stars", label: "GitHub marketing" },
      },
      {
        title: "Organic developer marketing for GraftCode",
        text: "The same playbook for GraftCode: sharper READMEs and example projects, real subreddit conversations, structured developer feedback on docs and onboarding, plus blogs and sessions.",
        link: { href: "/services/developer-marketing", label: "Developer marketing" },
      },
    ],
    operatingModel: [
      {
        title: "One community",
        text: "Every initiative drew on the same Geek Room builder network, so each partner reached people who actually build.",
      },
      {
        title: "A lead per partner",
        text: "One point of contact on our side owned the plan, timeline and follow-ups for each company.",
      },
      {
        title: "One playbook",
        text: "Platform, designs, promotion, sessions and marketing follow a process refined over 80+ events.",
      },
      {
        title: "Reporting back",
        text: "Every partner got a clear wrap-up of what ran and what came out of it.",
      },
    ],
    results: [
      { value: "12,500+", label: "Registrations across Infer-a-thon, Global AI Hackathon, HackSmart and Code Cubicle 6.0" },
      { value: "10,000+", label: "GitHub stars, plus developer feedback, through organic developer marketing" },
      { value: "65+", label: "Countries taking part in our biggest global hackathon" },
      { value: "Top 3", label: "Google rankings on global keyword lists, through SEO and content" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
