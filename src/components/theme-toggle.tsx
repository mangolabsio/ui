"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "./button";

/**
 * Which icon shows is decided in CSS off the class next-themes puts on <html>,
 * not in state. A mounted flag was the obvious way to write this and it costs a
 * frame of the wrong icon on every load, because the server cannot know the
 * theme and the placeholder it renders is a guess.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={className ?? "text-muted-foreground hover:text-foreground"}
    >
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  );
}
