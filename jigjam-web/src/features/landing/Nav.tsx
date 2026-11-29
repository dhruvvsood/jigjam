"use client";

import Link from "next/link";
import { landing } from "@/content/landing";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { JoinCodeDialog } from "./JoinCodeDialog";

/**
 * Full-width bar at the top of the page; as soon as you scroll it tucks into a
 * floating pill the width of the content column (Figma: "Landing — scrolled state").
 * The outer spacer keeps the page from jumping when the bar changes height.
 */
export function Nav() {
  const { nav } = landing;
  const scrolled = useScrolledPast(16);
  const ease = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  return (
    <div className="h-[60px] lg:h-[106px]">
      <header
        data-scrolled={scrolled}
        className={`fixed inset-x-0 top-0 z-40 px-3 transition-[padding] lg:px-page ${ease} ${scrolled ? "pt-3 lg:pt-4" : "pt-0"}`}
      >
        <div
          className={`flex items-center justify-between rounded-full border-2 transition-[margin,padding,background-color,border-color,box-shadow] ${ease} ${
            scrolled
              ? "border-ink bg-card/95 py-1.5 pr-1.5 pl-4 shadow-tactile backdrop-blur-md lg:mx-6 lg:py-2 lg:pr-2 lg:pl-5"
              : "border-transparent bg-transparent px-2 py-2 shadow-none lg:mx-0 lg:px-0 lg:py-6"
          }`}
        >
          <Link href="/" aria-label="Jigjam home" className="inline-flex">
            <span className={`inline-flex origin-left transition-transform ${ease} ${scrolled ? "scale-[0.85]" : "scale-100"}`}>
              <span className="lg:hidden">
                <Logo size={24} />
              </span>
              <span className="hidden lg:inline-flex">
                <Logo size={32} />
              </span>
            </span>
          </Link>
          <nav aria-label="Sections" className={`hidden items-center gap-5 whitespace-nowrap transition-[gap] lg:flex ${ease} ${scrolled ? "xl:gap-7" : "xl:gap-9"}`}>
            {nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`font-medium text-ink transition-[font-size,color] hover:text-terracotta ${ease} ${scrolled ? "text-[15px]" : "text-base"}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div
            className={`hidden origin-right items-center gap-4 whitespace-nowrap transition-transform lg:flex xl:gap-5 ${ease} ${
              scrolled ? "scale-[0.88]" : "scale-100"
            }`}
          >
            <JoinCodeDialog trigger="text" label={nav.join} />
            <Button href="/new">{nav.start}</Button>
          </div>
          <details className="group relative lg:hidden">
            <summary
              aria-label="Menu"
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border-2 border-ink bg-card [&::-webkit-details-marker]:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <div className="absolute right-0 z-20 mt-2 flex w-56 flex-col gap-1 rounded-2xl border-2 border-ink bg-card p-2 shadow-tactile">
              {nav.links.map((l) => (
                <a key={l.href} href={l.href} className="rounded-xl px-3 py-2.5 font-medium hover:bg-paper-deep">
                  {l.label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </header>
    </div>
  );
}
