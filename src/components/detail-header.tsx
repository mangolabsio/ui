import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/**
 * Detail chrome. The back link names where you came from rather than saying
 * "Back", so the page reads as a layer over that list rather than a dead end.
 */
export function DetailHeader({
  backHref,
  backLabel,
  title,
  subtitle,
  action,
}: {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-b px-6 py-4">
      <Link
        href={backHref}
        className="group -ml-1 mb-2.5 inline-flex items-center gap-1 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        {backLabel}
      </Link>

      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-semibold tracking-[-0.018em]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}
