import { site } from "@/data/site";
import { stat, totals } from "@/data/stats";
import type { EventItem } from "@/data/events";

/**
 * Structured data (schema.org JSON-LD) that says on every page what the visible page says:
 * who Geek Room is, its events and its FAQs. Search engines and AI answer engines read it to tie
 * the site to one entity. Keep it to facts shown on the site.
 */
export const SITE_URL = "https://www.geekroom.co.in";
const ORG_ID = `${SITE_URL}/#organization`;

export const ORG_SUMMARY = `Geek Room is a developer community of ${stat.buildersLong} builders across ${stat.countries} countries, founded in 2023 in Delhi, India. It runs hackathons, vibe-a-thons, meetups and hiring challenges (${stat.events} events, ${stat.registrations} hackathon registrations) with ${stat.partners} partner companies, and helps developer tools reach developers.`;

export function JsonLd({ data }: { data: object }) {
  // Escape "<" so no string in the data can close the script tag.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Geek Room",
        alternateName: ["GeekRoom", "Geek Room Community"],
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        description: ORG_SUMMARY,
        slogan: "Meet the smarter community",
        foundingDate: "2023",
        foundingLocation: { "@type": "Place", name: "Delhi, India" },
        areaServed: ["India", "Worldwide"],
        email: site.email,
        knowsAbout: [
          "Hackathons",
          "Developer community",
          "Developer marketing",
          "Developer relations",
          "Vibe coding",
          "Artificial intelligence",
          "Hiring challenges",
        ],
        sameAs: [site.socials.linkedin, site.socials.instagram, site.socials.linktree, site.spaces],
        subOrganization: {
          "@type": "Organization",
          name: "Spaces by Geek Room",
          url: site.spaces,
          description: "Geek Room's platform for hackathons, meetups and hiring challenges.",
        },
        // The community's size, as a member count.
        interactionStatistic: {
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/FollowAction",
          userInteractionCount: totals.builders,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Geek Room",
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const ONLINE = new Set(["Global Hackathon", "Vibe-a-thon"]);

export function eventLd(e: EventItem) {
  const online = ONLINE.has(e.kind) || /online/i.test(e.city);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description.join(" "),
    url: `${SITE_URL}/event/${e.slug}`,
    image: `${SITE_URL}${e.image}`,
    ...(e.iso ? { startDate: e.iso } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: online
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    location: online
      ? { "@type": "VirtualLocation", url: e.register?.url ?? `${SITE_URL}/event/${e.slug}` }
      : { "@type": "Place", name: e.location ?? e.city, address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: "IN" } },
    organizer: { "@id": ORG_ID, "@type": "Organization", name: "Geek Room", url: SITE_URL },
    isAccessibleForFree: true,
  };
}
