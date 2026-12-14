"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import Hero from "./Hero";
import Reach from "./Reach";
import Produced from "./Produced";
import Brief from "./Brief";
import Stages from "./Stages";
import Judging from "./Judging";
import Finalists from "./Finalists";
import { Barnaby, EmailChrono, PodiumSection, SynapseIQ } from "./Winners";
import Lessons from "./Lessons";
import ChapterNav from "./ChapterNav";
import { IN_VIEW_MARGIN } from "./config";
import "./vibe-a-thon.css";

/*
 * Vibe-a-thon with 2nd Brain Labs (Nov – Dec 2026): reach and results first, then the 14 finalists and the
 * three winners. Copy and numbers live in data/vibeathon.ts. The page's own closing call to action comes from
 * the case study route.
 */
export default function VibeathonStory() {
  const root = useRef<HTMLDivElement>(null);
  // Reduced motion is honoured only after mount: the server can't know the preference, and applying it
  // during hydration would make the first client render differ from the server HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Adds .is-in to every [data-reveal] element in the story as it crosses the trigger line.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: IN_VIEW_MARGIN, threshold: 0 },
    );
    const scan = () => el.querySelectorAll("[data-reveal]:not(.is-in)").forEach((n) => io.observe(n));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion={mounted ? "user" : "never"}>
      <div ref={root} className="vat">
        <Hero />
        <Reach />
        <Produced />
        <Brief />
        <Stages />
        <Judging />
        <Finalists />
        <PodiumSection />
        <Barnaby />
        <EmailChrono />
        <SynapseIQ />
        <Lessons />
        {/* The chapter navigator hides once this scrolls into view, so it never covers the closing panel */}
        <div data-vat-end aria-hidden />
        <ChapterNav />
      </div>
    </MotionConfig>
  );
}
