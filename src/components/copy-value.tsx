"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../lib/utils";

/**
 * A value that exists to be pasted somewhere else.
 *
 * An address, a host, a connection string — the only thing anyone does with
 * these is copy them, so the affordance is the whole row rather than a button
 * hidden beside it. Confirmation is the glyph swapping in place; a toast for
 * something this small is noise.
 */
export function CopyValue({
  value,
  label,
  className,
}: {
  value: string;
  /** What is being copied, for anyone not looking at the screen. */
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Copying twice quickly would otherwise let the first timer clear the second
  // confirmation, and the tick would vanish while the value was still fresh.
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Denied clipboard permission, or an insecure origin. Saying nothing is
      // wrong, but a thrown error here would take the page down with it.
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy ${label ?? "value"}`}
      className={cn(
        "group -mx-1.5 flex max-w-full items-center gap-2 rounded-md px-1.5 py-0.5 text-left transition-colors hover:bg-accent/60",
        className,
      )}
    >
      <span className="truncate text-[13px]">{value}</span>
      <span className="relative flex size-3.5 shrink-0 items-center justify-center">
        {copied ? (
          <Check className="size-3.5 text-success" />
        ) : (
          <Copy className="size-3.5 text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
        )}
      </span>
    </button>
  );
}
