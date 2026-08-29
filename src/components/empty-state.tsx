import type { ReactNode } from "react";
import { cn } from "../lib/utils";

/**
 * Deliberately carries no repeating pattern of its own. The page background
 * already owns the grid; drawing a second one here produced two grids at
 * different origins, which reads as a rendering fault rather than as texture.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  title: string;
  /**
   * Optional, and often better left out: a title like "Nothing runs in
   * Production" is the whole fact, and a second line beneath it is usually the
   * interface filling space or explaining itself.
   */
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center overflow-hidden rounded-xl border border-dashed px-6 py-14 text-center",
        className,
      )}
    >
      {/*
        A pool of light, not a tint. Amber at this size blurs to brown on a dark
        surface, so the pool is neutral and the warmth stays in the icon plate.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(38% 56% at 50% 32%, oklch(0.6 0.01 275 / 8%), transparent 74%)",
        }}
      />

      <div className="relative mb-5">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-xl bg-brand/25 blur-lg"
        />
        <div className="surface-lit flex size-11 items-center justify-center rounded-xl border bg-surface-raised text-muted-foreground">
          {icon}
        </div>
      </div>

      <p className="relative text-[14px] font-medium tracking-[-0.01em]">{title}</p>
      {description ? (
        <p className="relative mt-1.5 max-w-[46ch] text-[13px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="relative mt-5">{action}</div> : null}
    </div>
  );
}
