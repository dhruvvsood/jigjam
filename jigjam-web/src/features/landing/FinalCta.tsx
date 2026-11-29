import Image from "next/image";
import { landing } from "@/content/landing";
import { assets } from "@/content/assets";
import { Button } from "@/components/ui/Button";

const deco = [
  { a: assets.ctaPieces.tl, cls: "left-[2%] top-[60px]", rot: -18 },
  { a: assets.ctaPieces.tr, cls: "right-[2.5%] top-[70px]", rot: 14 },
  { a: assets.ctaPieces.bl, cls: "left-[8%] top-[330px]", rot: 22 },
  { a: assets.ctaPieces.br, cls: "right-[7%] top-[320px]", rot: -10 },
];

export function FinalCta() {
  const { finalCta } = landing;
  return (
    <section className="px-4 pb-8 lg:px-page lg:pb-24">
      <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[28px] border-2 border-ink bg-terracotta px-6 py-10 text-center lg:gap-7 lg:rounded-[40px] lg:border-[2.5px] lg:px-[72px] lg:py-24 lg:shadow-tactile">
        {deco.map(({ a, cls, rot }) => (
          <Image
            key={a.src}
            src={a.src}
            width={a.width}
            height={a.height}
            alt=""
            className={`pointer-events-none absolute hidden lg:block ${cls}`}
            style={{ transform: `rotate(${rot}deg)` }}
          />
        ))}
        <h2 className="font-display relative max-w-[300px] text-[32px] leading-[1.05] font-semibold tracking-[-0.03em] text-on-dark lg:max-w-[820px] lg:text-[68px] lg:leading-none lg:tracking-[-0.02em]">
          {finalCta.title}
        </h2>
        <div className="relative flex flex-col items-center gap-6 lg:flex-row">
          <Button href="/new" variant="dark">
            {finalCta.button}
          </Button>
          <a href="/new" className="hidden text-[17px] font-semibold text-on-dark underline underline-offset-4 lg:inline">
            {finalCta.link}
          </a>
        </div>
      </div>
    </section>
  );
}
