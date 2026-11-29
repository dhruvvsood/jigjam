import { landing } from "@/content/landing";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  const { faq } = landing;
  return (
    <section id="faq" className="flex scroll-mt-6 flex-col items-center gap-10 px-5 pt-4 pb-12 lg:gap-14 lg:px-page lg:pt-10 lg:pb-[120px]">
      <SectionHeading eyebrow={faq.eyebrow} title={faq.title} align="responsive" />
      <div className="grid w-full gap-4  lg:grid-cols-2 lg:gap-6">
        {faq.items.map((item) => (
          <details key={item.q} open className="group rounded-[20px] border-[1.5px] border-line bg-card px-7 pt-6 pb-[26px]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-xl font-semibold lg:text-[22px]">{item.q}</h3>
              <span aria-hidden="true" className="text-xl font-bold text-terracotta">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">—</span>
              </span>
            </summary>
            <p className="mt-2.5 text-base leading-normal text-soft">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
