import Image from "next/image";
import { landing } from "@/content/landing";
import { assets } from "@/content/assets";
import { Chip } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TableFeature() {
  const { table3d } = landing;
  return (
    <section className="flex flex-col-reverse gap-6 bg-paper-deep px-5 py-12 lg:flex-row lg:items-center lg:gap-14 lg:px-page lg:py-[120px]">
      <div className="lg:-my-8 lg:min-w-0 lg:flex-1">
        <Image
          src={assets.floatingPieces.src}
          width={assets.floatingPieces.width}
          height={assets.floatingPieces.height}
          alt={table3d.imageAlt}
          sizes="(min-width: 1024px) 680px, 100vw"
          className="h-auto w-full max-w-[725px]"
        />
      </div>
      <div className="flex flex-col gap-8 lg:w-[456px] lg:shrink-0">
        <SectionHeading eyebrow={table3d.eyebrow} title={table3d.title} sub={table3d.sub} align="left" />
        <ul className="flex flex-wrap gap-2.5" aria-label="Table controls">
          {table3d.controls.map((c) => (
            <li key={c}>
              <Chip>{c}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
