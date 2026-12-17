import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { communityPartners } from "@/data/site";
import type { PartnerLink } from "@/data/events";

/** A strip of partner logos, each linking to the partner. Defaults to the community partners. */
export default function CommunityPartners({
  className = "",
  label = "Community partners",
  items = communityPartners,
}: {
  className?: string;
  label?: string;
  items?: readonly PartnerLink[];
}) {
  return (
    <section className={`shell ${className}`}>
      <p className="label">{label}</p>
      <ul className="theme-dark mt-3 flex flex-wrap rounded-[1.25rem] border border-line bg-ink px-3 md:px-5">
        {items.map((p) => (
          <li key={p.name} className="border-b border-line">
            {(() => {
              const cls =
                "group flex h-24 items-center gap-3 pr-8 transition-colors hover:text-orange";
              const inner = (
                <>
                  <Image
                    src={p.logo}
                    alt={p.wordmark ? "" : p.name}
                    width={240}
                    height={55}
                    className={`w-auto opacity-90 transition-opacity group-hover:opacity-100 ${p.height ?? "h-10"}`}
                  />
                  {p.wordmark && <span className="font-display text-3xl font-extrabold [font-stretch:90%]">{p.name}</span>}
                  <ArrowUpRight className="size-5 text-subtle group-hover:text-orange" />
                </>
              );
              return p.url.startsWith("/") ? (
                <Link href={p.url} className={cls}>{inner}</Link>
              ) : (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
              );
            })()}
          </li>
        ))}
      </ul>
    </section>
  );
}
