"use client";

import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { isValidCode, normalizeCode, TABLE_CODE_ALPHABET, TABLE_CODE_LENGTH } from "@/lib/tableCode";

type Props = {
  label: string;
  /** "button" = secondary pill (hero), "text" = plain nav link style. */
  trigger: "button" | "text";
  className?: string;
};

const HINT = "Codes are 6 letters or numbers, like PQ4-82X";

export function JoinCodeDialog({ label, trigger, className = "" }: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputId = useId();
  const hintId = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const code = normalizeCode(value);
  const valid = isValidCode(code);
  // Only nag once the input can't become valid: a look-alike character or too many characters.
  const hasBadChar = [...code].some((ch) => !TABLE_CODE_ALPHABET.includes(ch));
  const showHint = hasBadChar || code.length > TABLE_CODE_LENGTH;

  function show() {
    setValue("");
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!valid) return;
    close();
    router.push(`/t/${code}`);
  }

  const triggerClass =
    trigger === "button"
      ? "inline-flex items-center justify-center rounded-full border-2 border-ink bg-card px-7 py-4 text-[17px] leading-none font-semibold text-ink shadow-tactile transition-[transform,box-shadow] duration-100 motion-safe:hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-tactile-pressed"
      : "text-base font-semibold text-ink hover:text-terracotta";

  return (
    <>
      <button ref={triggerRef} type="button" onClick={show} className={`${triggerClass} ${className}`}>
        {label}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`${inputId}-title`}
        onKeyDown={onKeyDown}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(92vw,420px)] rounded-3xl border-2 border-ink bg-card p-0 text-ink shadow-tactile backdrop:bg-ink/50"
      >
        {open ? (
          <form onSubmit={onSubmit} className="flex flex-col gap-4 p-6">
            <h2 id={`${inputId}-title`} className="font-display text-[28px] font-semibold">
              Join a table
            </h2>
            <label htmlFor={inputId} className="text-sm font-semibold text-soft">
              Table code
            </label>
            <input
              id={inputId}
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={9}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="PQ4-82X"
              aria-describedby={hintId}
              aria-invalid={showHint}
              className="rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-center text-2xl font-bold tracking-[0.2em] uppercase placeholder:text-line focus:outline-3 focus:outline-blue"
            />
            <p id={hintId} className={`text-sm ${showHint ? "text-terracotta" : "text-soft"}`} aria-live="polite">
              {showHint ? HINT : "It's in the invite link your friend sent."}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={close}
                className="flex-1 rounded-full border-2 border-ink bg-card px-5 py-3.5 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!valid}
                className="flex-1 rounded-full border-2 border-ink bg-terracotta px-5 py-3.5 font-semibold text-on-dark shadow-tactile disabled:cursor-not-allowed disabled:opacity-50"
              >
                Join
              </button>
            </div>
          </form>
        ) : null}
      </dialog>
    </>
  );
}
