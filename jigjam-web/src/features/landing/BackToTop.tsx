"use client";

import { useScrolledPast } from "@/hooks/useScrolledPast";

const pastHero = () => window.innerHeight * 0.9;

/** Small button tucked just under the pill navbar (right edge); appears once the hero is out of view. */
export function BackToTop() {
  const visible = useScrolledPast(pastHero);
  const goTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      onClick={goTop}
      className={`fixed top-[84px] right-4 z-30 flex size-11 items-center justify-center rounded-full border-2 border-ink bg-terracotta text-on-dark shadow-tactile transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue active:translate-y-[3px] active:shadow-tactile-pressed lg:top-[100px] lg:right-page lg:mr-6 lg:size-12 ${
        visible ? "opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
