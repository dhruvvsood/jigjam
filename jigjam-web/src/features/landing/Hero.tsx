import Image from "next/image";
import { landing } from "@/content/landing";
import { assets } from "@/content/assets";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { JoinCodeDialog } from "./JoinCodeDialog";

export function Hero() {
  const { hero } = landing;
  return (
    <section className="flex flex-col pt-6 lg:flex-row lg:items-center lg:gap-4 lg:justify-between lg:gap-8 lg:px-page lg:pt-12 lg:pb-24">
      <div className="flex flex-col gap-[18px] px-5 lg:w-[min(520px,48%)] lg:shrink-0 lg:gap-7 lg:px-0">
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-card px-3 py-1.5 text-xs font-semibold lg:gap-2 lg:px-3.5 lg:py-2 lg:text-sm">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-sage lg:size-2" />
          {hero.eyebrow}
        </p>
        <h1 className="font-display text-[44px] leading-none font-semibold tracking-[-0.034em] lg:text-[54px] xl:text-[70px] lg:leading-[0.98] lg:tracking-[-0.02em]">
          {hero.titleLead}{" "}
          <em className="font-display text-terracotta italic">{hero.titleAccent}</em>
        </h1>
        <p className="text-[17px] leading-normal text-soft lg:text-lg xl:text-xl">
          <span className="lg:hidden">{hero.subMobile}</span>
          <span className="hidden lg:inline">{hero.sub}</span>
        </p>
        <div className="flex flex-col gap-[18px] lg:flex-row lg:gap-4">
          <Button href="/new" className="w-full lg:w-auto">
            {hero.primary}
          </Button>
          <JoinCodeDialog trigger="button" label={hero.secondary} className="w-full lg:w-auto" />
        </div>
        <div className="flex items-center gap-2.5 lg:gap-3.5">
          <div className="flex -space-x-2 lg:-space-x-2.5">
            <Avatar initial="R" color="mustard" className="size-7 text-[13px] lg:size-10 lg:text-lg" />
            <Avatar initial="K" color="blue" className="size-7 text-[13px] lg:size-10 lg:text-lg" />
            <Avatar initial="A" color="blush" className="size-7 text-[13px] lg:size-10 lg:text-lg" />
            <Avatar initial="D" color="sage" className="size-7 text-[13px] lg:size-10 lg:text-lg" />
          </div>
          <p className="text-[13px] font-medium text-soft lg:text-[15px]">
            <span className="lg:hidden">{hero.reassuranceMobile}</span>
            <span className="hidden lg:inline">{hero.reassurance}</span>
          </p>
        </div>
      </div>
      <div className="relative mt-2 flex justify-center lg:mt-0 lg:min-w-0 lg:max-w-[600px] lg:flex-1">
        <Image
          src={assets.heroTableMobile.src}
          width={assets.heroTableMobile.width}
          height={assets.heroTableMobile.height}
          alt={hero.imageAlt}
          priority
          sizes="100vw"
          className="h-auto w-full max-w-[407px] lg:hidden"
        />
        <Image
          src={assets.heroTable.src}
          width={assets.heroTable.width}
          height={assets.heroTable.height}
          alt={hero.imageAlt}
          priority
          sizes="(min-width: 1024px) 600px, 0px"
          className="hidden h-auto w-full max-w-[792px] lg:block"
        />
      </div>
    </section>
  );
}
