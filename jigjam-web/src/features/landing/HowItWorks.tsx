import Image from "next/image";
import { landing } from "@/content/landing";
import { SectionHeading } from "@/components/ui/SectionHeading";

const numFill = { mustard: "bg-mustard", blue: "bg-blue", blush: "bg-blush" } as const;

export function HowItWorks() {
  const { steps } = landing;
  return (
    <section id="how" aria-labelledby="how-title" className="flex scroll-mt-6 flex-col gap-4 px-5 pt-14 pb-12 lg:items-center lg:gap-14 lg:px-page lg:py-[120px]">
      <SectionHeading id="how-title" eyebrow={steps.eyebrow} title={steps.title} align="responsive" />
      <ol className="flex flex-col gap-4 lg:grid lg:w-full lg:grid-cols-3 lg:gap-7">
        {steps.items.map((s) => (
          <li
            key={s.n}
            className="flex gap-3.5 rounded-[20px] border-2 border-ink bg-card p-4 lg:flex-col lg:gap-4 lg:rounded-[28px] lg:px-7 lg:pt-7 lg:pb-9 lg:shadow-tactile"
          >
            <Image
              src={s.art.src}
              width={s.art.width}
              height={s.art.height}
              alt={s.alt}
              sizes="352px"
              className="hidden h-auto w-full rounded-[18px] lg:block"
            />
            <span
              className={`font-hand flex h-fit shrink-0 items-center rounded-[14px] border-[1.5px] border-ink px-3 py-2.5 text-[22px] leading-none lg:hidden ${numFill[s.color]}`}
            >
              {s.n}
            </span>
            <span className="font-hand hidden text-[34px] leading-none text-terracotta lg:block">{s.n}</span>
            <div className="flex flex-col gap-1 lg:gap-4">
              <h3 className="font-display text-xl font-semibold lg:text-[32px] lg:tracking-[-0.01em]">{s.title}</h3>
              <p className="text-sm leading-[1.45] text-soft lg:text-[17px] lg:leading-[1.55]">
                <span className="lg:hidden">{s.bodyMobile}</span>
                <span className="hidden lg:inline">{s.body}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
