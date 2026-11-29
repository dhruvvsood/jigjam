import type { ReactNode } from "react";

export function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border-[1.5px] px-3.5 py-2 text-sm font-semibold ${
        active ? "border-ink bg-ink text-on-dark" : "border-line bg-card text-ink"
      }`}
    >
      {children}
    </span>
  );
}
