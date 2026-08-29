"use client";

import { CircleHelp } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./tooltip";
import { cn } from "../lib/utils";

/**
 * Where explanation goes.
 *
 * If a sentence describes how the system works rather than helping someone act,
 * it does not belong on the screen — it belongs here, available on demand to
 * whoever wants it and invisible to everyone else.
 */
export function HelpTip({
  children,
  className,
  label = "More information",
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        aria-label={label}
        className={cn(
          "focus-visible:ring-ring/60 inline-flex size-4 shrink-0 items-center justify-center rounded-full align-middle text-fg-subtle transition-colors outline-none hover:text-muted-foreground focus-visible:ring-2",
          className,
        )}
      >
        <CircleHelp className="size-3.5" />
      </TooltipTrigger>
      <TooltipContent className="max-w-[260px] text-[12px] leading-relaxed">
        {children}
      </TooltipContent>
    </Tooltip>
  );
}
