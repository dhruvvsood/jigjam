import Image from "next/image";
import { landing } from "@/content/landing";
import { assets } from "@/content/assets";

export function LiveHands() {
  const { live } = landing;
  return (
    <section
      aria-labelledby="live-title"
      className="flex flex-col gap-4 bg-felt px-5 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:gap-[72px] lg:px-page lg:py-[120px]"
    >
      <div className="flex flex-col gap-4 lg:max-w-[440px] lg:gap-8">
        <div className="flex flex-col gap-3 lg:gap-4">
          <p className="font-hand text-2xl text-mustard lg:text-[30px]">{live.eyebrow}</p>
          <h2
            id="live-title"
            className="font-display max-w-[520px] text-[32px] leading-[1.05] font-semibold tracking-[-0.03em] text-on-dark lg:text-[56px] lg:tracking-[-0.015em]"
          >
            {live.title}
          </h2>
          <p className="max-w-[500px] text-base leading-normal text-on-dark/80 lg:text-[19px] lg:leading-[1.55]">
            <span className="lg:hidden">{live.subMobile}</span>
            <span className="hidden lg:inline">{live.sub}</span>
          </p>
        </div>
        <ul className="hidden flex-col gap-3.5 lg:flex">
          {live.bullets.map((b) => (
            <li key={b.text} className="flex items-center gap-3.5 text-lg font-medium text-on-dark">
              <Image src={b.icon.src} width={b.icon.width} height={b.icon.height} alt="" />
              {b.text}
            </li>
          ))}
        </ul>
      </div>
      <Image
        src={assets.liveBoard.src}
        width={assets.liveBoard.width}
        height={assets.liveBoard.height}
        alt={live.imageAlt}
        sizes="(min-width: 1024px) 640px, 100vw"
        className="h-auto w-full max-w-[640px] lg:min-w-0 lg:flex-1"
      />
    </section>
  );
}
