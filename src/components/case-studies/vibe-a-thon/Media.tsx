import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

/**
 * A picture from a public source, framed in a fixed ratio and credited underneath.
 * Frames: "golden" (1.618 : 1) for video stills, "silver" (1.414 : 1) for screenshots, "square" for posters.
 * The credit names where the picture comes from and links to it, so every image on the page is traceable.
 */
export default function Media({
  src, alt, ratio = "golden", position = "center", href, video = false, credit, creditHref, className = "",
}: {
  src: string;
  alt: string;
  ratio?: "golden" | "silver" | "square";
  position?: string;
  href?: string;
  video?: boolean;
  credit: string;
  creditHref: string;
  className?: string;
}) {
  const aspect = ratio === "golden" ? "aspect-[1.618/1]" : ratio === "silver" ? "aspect-[1.414/1]" : "aspect-square";
  const frame = (
    <span className={`relative block overflow-hidden rounded-[1rem] border border-line-strong bg-[#0d0e0c] ${aspect}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 760px, 100vw"
        className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover/media:scale-[1.03]"
        style={{ objectPosition: position }}
      />
      {video && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-paper/90 text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover/media:scale-110">
            <Play className="size-5 translate-x-0.5" />
          </span>
        </span>
      )}
    </span>
  );
  return (
    <figure className={`group/media ${className}`}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block" aria-label={`${alt} (opens in a new tab)`}>
          {frame}
        </a>
      ) : (
        frame
      )}
      <figcaption className="label mt-[0.618rem] flex items-start gap-[0.618rem]">
        <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-orange transition-all duration-300 group-hover/media:w-8" />
        <a href={creditHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-[0.382rem] transition-colors hover:text-orange">
          {credit} <ArrowUpRight className="size-3" aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}
