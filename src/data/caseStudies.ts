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
    challenge: [
      "Fourteen partner companies each wanted their own program this quarter, and each wanted it live now. Some needed builders from around the world using their product, some needed reach across India, and some needed developers to find and star their repos.",
      "Running seven initiatives in parallel usually means something slips: a partner gets less attention, promotion runs late, or the wrap-up never arrives. The goal was to run all seven at full quality, with each partner getting the same care as if they were the only one.",
    ],
    approach: [
      {
        title: "Global AI Hackathon",
        text: "Our widest reach this quarter: 3,000 builders registered from 65+ countries. Bifrost (by Maxim AI) was title partner, with Tavily, Omnidimension and Pathway alongside.",
        link: { href: "/case-studies/bifrost", label: "Read the Bifrost case study" },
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
