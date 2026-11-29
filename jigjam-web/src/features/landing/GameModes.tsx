import Image from "next/image";
import { landing } from "@/content/landing";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GameModes() {
  const { modes } = landing;
  return (
    <section id="modes" className="flex scroll-mt-6 flex-col gap-4 py-12 pl-5 lg:items-center lg:gap-14 lg:px-page lg:py-[120px]">
      <div className="pr-5 lg:pr-0">
        <SectionHeading eyebrow={modes.eyebrow} title={modes.title} sub={modes.sub} align="responsive" />
      </div>
      <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto pr-5 pb-2 lg:grid lg:w-full lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pr-0 lg:pb-0">
        {modes.items.map((m) => (
          <li
            key={m.title}
            className="flex w-[240px] shrink-0 snap-start flex-col gap-2.5 rounded-[22px] border-2 border-ink bg-card p-[18px] lg:min-h-[300px] lg:w-auto lg:gap-3.5 lg:rounded-3xl lg:px-6 lg:pt-6 lg:pb-7"
          >
            <div className="flex items-center justify-between">
              <Image src={m.icon.src} width={m.icon.width} height={m.icon.height} alt="" className="size-11 lg:size-[60px]" />
              <div className="flex gap-1.5">
                {m.soon ? (
                  <span className="rounded-full bg-ink px-2.5 py-[5px] text-[13px] leading-none font-semibold text-on-dark">Soon</span>
                ) : null}
                <span className="rounded-full bg-paper-deep px-2.5 py-[5px] text-[13px] leading-none font-semibold">{m.tag}</span>
              </div>
            </div>
            <span aria-hidden="true" className="hidden h-6 lg:block" />
            <h3 className="font-display text-[22px] font-semibold lg:text-[28px] lg:tracking-[-0.01em]">{m.title}</h3>
            <p className="text-sm leading-[1.45] text-soft lg:text-base lg:leading-normal">{m.body}</p>
          </li>
        ))}
        <li className="hidden min-h-[300px] shrink-0 flex-col items-center justify-center gap-3.5 rounded-3xl border-2 border-dashed border-ink p-6 text-center lg:flex">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <h3 className="font-display text-[26px] font-semibold">{modes.idea.title}</h3>
          <p className="max-w-[220px] text-base leading-normal text-soft">{modes.idea.body}</p>
        </li>
      </ul>
    </section>
  );
}
