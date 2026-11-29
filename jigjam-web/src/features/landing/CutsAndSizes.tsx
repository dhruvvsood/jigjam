import Image from "next/image";
import { landing } from "@/content/landing";
import { SectionHeading } from "@/components/ui/SectionHeading";

const artFill = {
  mustard: "bg-mustard",
  blush: "bg-blush",
  blue: "bg-blue",
  sage: "bg-sage",
  terracotta: "bg-terracotta",
} as const;

export function CutsAndSizes() {
  const { cuts, sizes } = landing;
  return (
    <section id="sizes" className="flex scroll-mt-6 flex-col items-center gap-10 bg-paper-deep px-5 py-12 lg:gap-14 lg:px-page lg:py-[120px]">
      <SectionHeading eyebrow={cuts.eyebrow} title={cuts.title} sub={cuts.sub} align="responsive" />
      <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {cuts.items.map((c) => (
          <li
            key={c.title}
            className={`flex flex-col gap-3 rounded-3xl bg-card p-4 lg:px-5 lg:pt-5 lg:pb-6 ${
              c.isDefault ? "border-[3.5px] border-terracotta" : "border-2 border-ink"
            }`}
          >
            <div className={`flex justify-center rounded-2xl py-5 ${artFill[c.color]}`}>
              <Image src={c.art.src} width={c.art.width} height={c.art.height} alt="" className="h-auto w-[96px] lg:w-[120px]" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-xl font-semibold lg:text-2xl">{c.title}</h3>
              {c.isDefault ? (
                <span className="rounded-full bg-terracotta px-2 py-[3px] text-[11px] font-bold text-on-dark">Default</span>
              ) : (
                <span className="rounded-full bg-ink px-2 py-[3px] text-[11px] font-bold text-on-dark">Soon</span>
              )}
            </div>
            <p className="text-sm leading-[1.45] text-soft lg:text-[15px]">{c.body}</p>
          </li>
        ))}
      </ul>
      <div className="flex w-full flex-col items-center gap-3 lg:w-auto lg:max-w-full lg:flex-row lg:gap-3 lg:rounded-[32px] lg:border-2 lg:border-ink lg:bg-card lg:p-3">
        <p className="text-[15px] font-bold text-soft lg:pl-1.5">{sizes.label}</p>
        <ul aria-label="Piece counts" className="flex flex-wrap justify-center gap-2">
          {sizes.items.map((s) => {
            const on = s.count === sizes.defaultCount;
            return (
              <li
                key={s.count}
                aria-current={on ? "true" : undefined}
                className={`flex items-center gap-2 rounded-full px-[18px] py-2.5 ${on ? "bg-ink text-on-dark" : "bg-paper"}`}
              >
                <span className="text-[15px] font-bold">{s.name}</span>
                <span className={`text-sm font-medium ${on ? "text-mustard" : "text-soft"}`}>{s.count}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
