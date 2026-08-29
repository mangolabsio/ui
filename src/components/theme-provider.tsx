"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

/*
 * useTheme is re-exported for the same reason toast is: next-themes keeps the
 * theme in a React context, and a component reading it from the app's own copy
 * of the package is reading a context this provider never filled.
 */
export { useTheme };
