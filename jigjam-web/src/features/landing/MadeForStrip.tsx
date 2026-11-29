import { Fragment } from "react";
import { landing } from "@/content/landing";

const dots = ["bg-terracotta", "bg-sage", "bg-blue", "bg-blush"];

export function MadeForStrip() {
  const { madeFor } = landing;
  return (
    <section aria-label="Who plays Jigjam" className="bg-ink px-5 py-[18px] lg:py-[26px]">
      <ul className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 lg:gap-7">
        <li className="hidden text-sm font-bold tracking-[0.12em] text-mustard uppercase lg:block">{madeFor.label}</li>
        {madeFor.items.map((item, i) => (
          <Fragment key={item}>
            <li className={`font-display text-lg text-on-dark italic lg:text-[26px] ${i === 4 ? "hidden lg:list-item" : ""}`}>
              {item}
              {i < 3 ? <span className="lg:hidden"> ·</span> : null}
            </li>
            {i < madeFor.items.length - 1 ? (
              <li aria-hidden="true" className={`hidden size-2 rounded-full lg:block ${dots[i]}`} />
            ) : null}
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
