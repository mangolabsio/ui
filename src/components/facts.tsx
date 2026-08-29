import type { ReactNode } from "react";

/**
 * Label-and-value rows for a detail view. The label sits beside the thing it
 * describes rather than floating to the far edge — on a wide screen that puts a
 * word a thousand pixels from its own value.
 */
export function Facts({ children }: { children: ReactNode }) {
  return <dl className="divide-y">{children}</dl>;
}

export function Fact({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  /** Shown after the value, for the qualification a value cannot carry alone. */
  hint?: string | null;
}) {
  return (
    <div className="flex items-baseline gap-4 px-4 py-2.5">
      <dt className="w-32 shrink-0 text-[12px] text-fg-subtle">{label}</dt>
      <dd className="min-w-0 flex-1 text-[13px]">
        {children}
        {hint ? (
          <span className="ml-1.5 text-[12px] text-muted-foreground">{hint}</span>
        ) : null}
      </dd>
    </div>
  );
}
