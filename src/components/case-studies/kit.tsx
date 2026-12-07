"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import PartnerMark from "@/components/partners/PartnerMark";
import { directory } from "@/data/partners";

/**
 * Shared pieces for the bespoke, animated case study layouts:
 * count-up numbers, a play-once in-view trigger, section spacing, partner logos and flags.
 */

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Partners that aren't in the directory yet */
const extraPartners: Record<string, { logo?: string; mark?: boolean; invert?: boolean }> = {
  GraftCode: { logo: "/images/partners/graftcode.png", mark: true },
  Wayzyy: { logo: "/images/partners/wayzyy.svg", mark: true },
  "Lungoor Notes": { logo: "/images/partners/lungoor-notes.png", mark: true },
};
const aliases: Record<string, string> = { Omnidimension: "OmniDimension", AWS: "Amazon Web Services" };

export function Logo({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  const p = extraPartners[name] ?? directory.find((d) => d.name === (aliases[name] ?? name)) ?? {};
  return <PartnerMark name={name} logo={p.logo} mark={p.mark} invert={p.invert} size={size} />;
}

export function CountUp({ value, prefix = "", suffix = "", run, delay = 0 }: { value: number; prefix?: string; suffix?: string; run: boolean; delay?: number }) {
  const [v, setV] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!run) return;
    if (reduced) return setV(value);
    const c = animate(0, value, { duration: 1.6, delay, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [run, value, delay, reduced]);
  return (
    <span className="tabular-nums">
      {prefix}
      {Math.round(v).toLocaleString("en-US")}
      {suffix && <span className="text-orange">{suffix}</span>}
    </span>
  );
}

export function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();
  return [ref, seen || !!reduced] as const;
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`shell pb-24 md:pb-32 ${className}`}>{children}</section>;
}

/** ISO 3166 codes for the countries in data/reach, so each gets its flag */
const iso: Record<string, string> = {
  India: "IN", Philippines: "PH", Malaysia: "MY", Indonesia: "ID", Singapore: "SG", Japan: "JP", "South Korea": "KR", China: "CN",
  "Hong Kong": "HK", Vietnam: "VN", Thailand: "TH", "Saudi Arabia": "SA", UAE: "AE", Qatar: "QA", Bahrain: "BH", Jordan: "JO",
  Lebanon: "LB", Israel: "IL", Iraq: "IQ", Syria: "SY", Turkey: "TR", Azerbaijan: "AZ", Uzbekistan: "UZ", Kyrgyzstan: "KG",
  Pakistan: "PK", Bangladesh: "BD", "Sri Lanka": "LK", Nepal: "NP", "United Kingdom": "GB", Ireland: "IE", France: "FR", Spain: "ES",
  Italy: "IT", Belgium: "BE", Austria: "AT", Sweden: "SE", Iceland: "IS", Poland: "PL", Romania: "RO", Ukraine: "UA", Russia: "RU",
  Kosovo: "XK", Nigeria: "NG", Ghana: "GH", Kenya: "KE", Egypt: "EG", "South Africa": "ZA", Ethiopia: "ET", Uganda: "UG",
  Cameroon: "CM", Tunisia: "TN", Algeria: "DZ", Togo: "TG", "DR Congo": "CD", "United States": "US", Canada: "CA", Nicaragua: "NI",
  "St Kitts & Nevis": "KN", Brazil: "BR", Argentina: "AR", Chile: "CL", Colombia: "CO", Peru: "PE", Bolivia: "BO", Australia: "AU", Europe: "EU",
};
export const flag = (name: string) => [...(iso[name] ?? "")].map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65)).join("");
