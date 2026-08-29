import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function Section({
  title,
  description,
  children,
  footer,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  // shrink-0 is load-bearing: inside a scrolling flex column children shrink by
  // default, and combined with overflow-hidden that silently clips a section's
  // own content instead of letting the column scroll.
  return (
    <section className={cn("shrink-0 overflow-hidden rounded-xl border", className)}>
      <div className="border-b bg-surface-raised/40 px-4 py-3">
        <h2 className="text-[13px] font-medium tracking-[-0.01em]">{title}</h2>
        {description ? (
          <p className="mt-0.5 text-[12px] text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="p-4">{children}</div>
      {footer ? (
        <div className="flex items-center justify-end gap-2 border-t bg-surface-raised/25 px-4 py-3">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
