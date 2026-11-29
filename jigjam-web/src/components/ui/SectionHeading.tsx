type Props = {
  eyebrow: string;
  title: string;
  sub?: string;
  tone?: "light" | "dark";
  align?: "center" | "left" | "responsive";
  id?: string;
};

export function SectionHeading({ eyebrow, title, sub, tone = "light", align = "center", id }: Props) {
  const wrap =
    align === "center"
      ? "items-center text-center"
      : align === "left"
        ? "items-start text-left"
        : "items-start text-left lg:items-center lg:text-center";
  return (
    <div className={`flex flex-col gap-3 lg:gap-4 ${wrap}`}>
      <p className={`font-hand text-2xl lg:text-[30px] ${tone === "dark" ? "text-mustard" : "text-terracotta"}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`font-display text-[32px] leading-[1.05] font-semibold tracking-[-0.03em] lg:text-[56px] lg:tracking-[-0.015em] ${
          tone === "dark" ? "text-on-dark" : "text-ink"
        } ${align === "left" ? "max-w-[520px]" : "lg:max-w-[860px]"}`}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={`text-base leading-[1.55] lg:text-[19px] ${tone === "dark" ? "text-on-dark/80" : "text-soft"} ${
            align === "left" ? "max-w-[500px]" : "lg:max-w-[640px]"
          }`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
