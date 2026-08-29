"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, LoaderCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./tooltip";
import { cn } from "../lib/utils";

export type ButtonState = "idle" | "loading" | "success" | "error";

/**
 * A button that owns its own transition between idle / working / done.
 *
 * The width is pinned by the label, and only the leading glyph swaps, so the
 * button never reflows mid-interaction — the thing that makes most loading
 * buttons feel cheap.
 *
 * A button explains itself on hover rather than through a `?` beside it. A mark
 * hanging off a control is a second thing to aim at for a sentence the reader
 * gets by resting on the one they were already reaching for, and a row of them
 * makes a set of actions read as a form. Fields keep their `?`: a field has no
 * hover target of its own worth the name, and its label is not the thing being
 * explained.
 */
export function StatefulButton({
  state = "idle",
  icon,
  loadingLabel,
  successLabel,
  children,
  className,
  variant = "primary",
  glow = false,
  fullWidth = false,
  tip,
  ...props
}: React.ComponentProps<"button"> & {
  state?: ButtonState;
  icon?: React.ReactNode;
  loadingLabel?: string;
  successLabel?: string;
  /**
   * `positive` and `destructive` colour a button by what pressing it does, for
   * the two acts where that is worth carrying. They are not a state: the label
   * still says the act, because a reader who does not already know the legend
   * cannot tell green-means-running from green-means-start.
   */
  variant?: "primary" | "secondary" | "positive" | "destructive";
  glow?: boolean;
  fullWidth?: boolean;
  /** What pressing it does, shown on hover. One short sentence, two at most. */
  tip?: React.ReactNode;
}) {
  const label =
    state === "loading"
      ? (loadingLabel ?? children)
      : state === "success"
        ? (successLabel ?? children)
        : children;

  const glyph =
    state === "loading" ? (
      <LoaderCircle className="size-4 animate-spin" />
    ) : state === "success" ? (
      <Check className="size-4" />
    ) : (
      icon
    );

  const control = (
    <button
      {...props}
      disabled={props.disabled || state === "loading" || state === "success"}
      className={cn(
        "relative flex h-9 items-center justify-center gap-2 rounded-lg px-4 text-[13px] font-medium",
        fullWidth && "w-full",
        "transition-[transform,background-color,border-color,opacity] duration-150",
        "active:scale-[0.985] disabled:cursor-not-allowed",
        "focus-visible:ring-ring/60 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : variant === "positive"
            ? "bg-success text-white hover:bg-success/90 focus-visible:ring-success/50"
            : variant === "destructive"
              ? "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/50"
              : "border border-border-strong bg-card/60 text-foreground hover:bg-accent",
        // Working states are self-disabling, so they must stay fully opaque;
        // only a genuinely unavailable button should read as dimmed.
        state === "loading" || state === "success"
          ? "disabled:opacity-100"
          : "disabled:opacity-45",
        className,
      )}
    >
      {/* Only reserve leading space when there is actually a glyph to show,
          otherwise the label sits off-centre. */}
      {glyph ? (
        <span className="relative flex size-4 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {glyph}
            </motion.span>
          </AnimatePresence>
        </span>
      ) : null}
      <span>{label}</span>
    </button>
  );

  return (
    <div className={cn("relative", fullWidth && "w-full")}>
      {glow ? (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-4 -bottom-1 h-6 rounded-full blur-xl transition-opacity duration-500",
            variant === "primary"
              ? "bg-foreground/25 dark:bg-foreground/20"
              : "bg-transparent",
            state === "loading" ? "opacity-100" : "opacity-70",
          )}
        />
      ) : null}

      {/*
        Anchored to the button itself rather than to this wrapper, so resting on
        it and reaching it by keyboard both open the same sentence. A wrapper as
        the trigger never receives focus, and the explanation would be available
        to a mouse and to nothing else.
      */}
      {tip ? (
        <Tooltip>
          <TooltipTrigger asChild>{control}</TooltipTrigger>
          <TooltipContent className="max-w-[260px] text-[12px] leading-relaxed">
            {tip}
          </TooltipContent>
        </Tooltip>
      ) : (
        control
      )}
    </div>
  );
}
