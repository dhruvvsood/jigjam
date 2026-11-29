export type PlayerColor = "mustard" | "blue" | "blush" | "sage" | "terracotta";

const fills: Record<PlayerColor, string> = {
  mustard: "bg-mustard",
  blue: "bg-blue",
  blush: "bg-blush",
  sage: "bg-sage",
  terracotta: "bg-terracotta",
};

type Props = { initial: string; color: PlayerColor; size?: number; /** Tailwind size classes; overrides `size`. */ className?: string };

export function Avatar({ initial, color, size = 40, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`font-display inline-flex shrink-0 items-center justify-center rounded-full border-2 border-ink font-semibold text-ink ${fills[color]} ${className ?? ""}`}
      style={className ? undefined : { width: size, height: size, fontSize: size * 0.45 }}
    >
      {initial}
    </span>
  );
}
