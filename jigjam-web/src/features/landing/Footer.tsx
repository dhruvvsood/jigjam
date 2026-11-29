import { landing } from "@/content/landing";

export function Footer() {
  const { footer } = landing;
  return (
    <footer className="flex flex-col gap-6 bg-ink px-5 pt-7 pb-10 lg:flex-row lg:items-center lg:justify-between lg:px-page lg:py-10">
      <div className="flex flex-col gap-1.5 lg:gap-2">
        <p className="font-display text-[22px] font-semibold text-on-dark lg:text-[28px]">Jigjam</p>
        <p className="text-sm text-on-dark/70 lg:text-[15px]">
          <span className="lg:hidden">{footer.lineMobile}</span>
          <span className="hidden lg:inline">{footer.line}</span>
        </p>
      </div>
      <ul className="flex flex-wrap gap-x-7 gap-y-2">
        {footer.links.map((l) => (
          <li key={l} className="text-[15px] font-medium text-on-dark">
            {l}
          </li>
        ))}
      </ul>
    </footer>
  );
}
