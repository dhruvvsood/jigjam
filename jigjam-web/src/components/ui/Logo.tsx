import Image from "next/image";
import { assets } from "@/content/assets";

export function Logo({ size = 32, tone = "ink" }: { size?: number; tone?: "ink" | "on-dark" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src={assets.logoMark.src} alt="" width={size} height={size} priority />
      <span
        className={`font-display font-semibold leading-none ${tone === "ink" ? "text-ink" : "text-on-dark"}`}
        style={{ fontSize: size * 0.8125 }}
      >
        Jigjam
      </span>
    </span>
  );
}
