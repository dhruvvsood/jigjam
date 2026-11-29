import Image from "next/image";
import { landing } from "@/content/landing";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function UseCases() {
  const { useCases } = landing;
  return (
    <section className="flex flex-col items-center gap-10 px-5 py-12 lg:gap-14 lg:px-page lg:py-[120px]">
      <SectionHeading eyebrow={useCases.eyebrow} title={useCases.title} align="responsive" />
      <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {useCases.items.map((u) => (
          <li key={u.title} className="flex flex-col gap-3.5 rounded-3xl border-2 border-ink bg-card px-7 pt-7 pb-8 lg:px-6">
            <Image src={u.icon.src} width={u.icon.width} height={u.icon.height} alt="" />
            <h3 className="font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.005em]">{u.title}</h3>
            <p className="text-base leading-normal text-ink">{u.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
