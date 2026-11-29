import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-terracotta text-on-dark border-2 border-ink shadow-tactile",
  secondary: "bg-card text-ink border-2 border-ink shadow-tactile",
  dark: "bg-ink text-on-dark shadow-tactile",
};

const sizes = { md: "px-7 py-4 text-[17px]", sm: "px-5 py-3 text-[15px]" } as const;

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold leading-none whitespace-nowrap " +
  "transition-[transform,box-shadow] duration-100 motion-safe:hover:-translate-y-0.5 " +
  "active:translate-y-[3px] active:shadow-tactile-pressed focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:translate-y-0";

type CommonProps = { variant?: Variant; size?: keyof typeof sizes; className?: string; children: ReactNode };
type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className">;
type PlainButtonProps = CommonProps & { href?: undefined } & Omit<ComponentProps<"button">, "className">;

export function Button(props: LinkButtonProps | PlainButtonProps) {
  if (props.href !== undefined) {
    const { href, variant = "primary", size = "md", className = "", children, ...rest } = props;
    return (
      <Link href={href} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
        {children}
      </Link>
    );
  }
  const { variant = "primary", size = "md", className = "", children, type = "button", ...rest } = props;
  delete (rest as { href?: string }).href;
  return (
    <button type={type} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
