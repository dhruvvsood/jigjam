import { Logo } from "./Logo";
import { Button } from "./Button";

export function Placeholder({ title, body }: { title: string; body: string }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-5 py-12">
      <Logo size={32} />
      <div className="flex max-w-[460px] flex-col items-center gap-4 rounded-3xl border-2 border-ink bg-card px-8 py-10 text-center shadow-tactile">
        <h1 className="font-display text-[32px] leading-[1.05] font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="text-base leading-normal text-soft">{body}</p>
        <Button href="/" variant="secondary">
          Back home
        </Button>
      </div>
    </main>
  );
}
