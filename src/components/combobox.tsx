"use client";

import * as React from "react";
import { Check, ChevronsUpDown, LoaderCircle, Search } from "lucide-react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "../lib/utils";

/**
 * A value chosen from a list that has to be fetched, or typed when it cannot be.
 *
 * A plain select is wrong here: two hundred repositories is not a dropdown, and
 * the list is not known until an account has been connected and asked. But an
 * empty text box is wrong too, because the whole value of connecting an account
 * is not having to remember exactly how a repository is spelled.
 *
 * So: type to filter, click to choose, and **what was typed is still the value
 * if nothing matches**. A picker that refuses everything it has not heard of
 * would make a fresh repository unusable until some cache caught up.
 */

export type Option = { value: string; label?: string; hint?: string };

export function Combobox({
  id,
  value,
  onChange,
  options,
  loading = false,
  error = null,
  onOpen,
  placeholder,
  empty = "Nothing found.",
  className,
  disabled = false,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly Option[];
  loading?: boolean;
  error?: string | null;
  /** Fetched when it opens, not on mount: most fields are never touched. */
  onOpen?: () => void;
  placeholder?: string;
  empty?: string;
  className?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const needle = query.trim().toLowerCase();
  const shown = React.useMemo(
    () =>
      needle === ""
        ? options
        : options.filter((option) =>
            `${option.value} ${option.label ?? ""}`.toLowerCase().includes(needle),
          ),
    [options, needle],
  );

  function pick(next: string) {
    onChange(next);
    setOpen(false);
    setQuery("");
  }

  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) onOpen?.();
      }}
    >
      <PopoverPrimitive.Trigger asChild>
        <button
          id={id}
          type="button"
          disabled={disabled}
          className={cn(
            "flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs transition-[color,box-shadow] outline-none",
            "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
            "disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30",
            className,
          )}
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>
            {value || placeholder}
          </span>
          <ChevronsUpDown className="size-3.5 shrink-0 text-fg-subtle" />
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={4}
          className="z-50 w-[var(--radix-popover-trigger-width)] min-w-[16rem] overflow-hidden rounded-md border bg-popover shadow-md"
        >
          <div className="flex items-center gap-2 border-b px-3">
            <Search className="size-3.5 shrink-0 text-fg-subtle" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                // Enter takes what was typed when nothing matched, so a
                // repository the list has not caught up with is still usable.
                if (event.key === "Enter" && shown.length === 0 && query.trim()) {
                  event.preventDefault();
                  pick(query.trim());
                }
              }}
              placeholder="Filter"
              spellCheck={false}
              autoCapitalize="off"
              className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            {loading ? (
              <LoaderCircle className="size-3.5 shrink-0 animate-spin text-fg-subtle" />
            ) : null}
          </div>

          <div className="max-h-64 overflow-y-auto p-1">
            {error ? (
              <p role="alert" className="px-2 py-3 text-[12px] text-destructive">
                {error}
              </p>
            ) : loading && options.length === 0 ? (
              <p className="px-2 py-3 text-[12px] text-muted-foreground">Loading…</p>
            ) : shown.length === 0 ? (
              <p className="px-2 py-3 text-[12px] text-muted-foreground">
                {query.trim() ? `Press enter to use "${query.trim()}".` : empty}
              </p>
            ) : (
              shown.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => pick(option.value)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-accent",
                    option.value === value && "bg-accent",
                  )}
                >
                  <Check
                    className={cn(
                      "size-3.5 shrink-0",
                      option.value === value ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {option.label ?? option.value}
                  </span>
                  {option.hint ? (
                    <span className="shrink-0 text-[11px] text-fg-subtle">
                      {option.hint}
                    </span>
                  ) : null}
                </button>
              ))
            )}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
