# @mangolabsio/ui

The Mango design system: the tokens, the primitives, and the layout pieces every
Mango product is assembled from. It was extracted from MangoPanel, which is
still its largest consumer.

It ships **source**, not a build. A consumer's bundler compiles the `.tsx` files
directly, which is why there is no `dist/`, no watch task, and no step between
editing a component and seeing it. The cost is that every consumer has to name
the package in `transpilePackages` and tell Tailwind to look inside it; both are
one line and both are below.

## Using it

```bash
pnpm add github:mangolabsio/ui
```

The repository is public, so nothing has to be authenticated to install it —
which is the point: a consumer's CI and its container build resolve it the same
way a laptop does. pnpm records the commit in the lockfile, so a build is
reproducible even though the spec names a branch. `pnpm update @mangolabsio/ui`
is how a consumer takes a newer one.

Three wiring steps, and all three are load-bearing.

**The stylesheet.** Tailwind first, then this. The package brings its own
`tw-animate-css`, because its components animate with it and a component that
only animates when the app remembered a second import is a component that does
not animate.

```css
/* app/globals.css */
@import "tailwindcss";
@import "@mangolabsio/ui/theme.css";
@source "../../node_modules/@mangolabsio/ui/src";
```

The `@source` line is not optional. Tailwind ignores `node_modules` when it goes
looking for classes, so without it every component from this package renders
unstyled while every class the app writes itself works — which reads as the
package being broken rather than as the scan being short. The path is relative
to the stylesheet.

**The compiler.** Source in `node_modules` is not compiled by default:

```ts
// next.config.ts
const nextConfig: NextConfig = {
  transpilePackages: ["@mangolabsio/ui"],
};
```

**The providers.** Both belong at the root, once:

```tsx
// app/layout.tsx
import { ThemeProvider } from "@mangolabsio/ui/theme-provider";
import { TooltipProvider } from "@mangolabsio/ui/tooltip";
import { Toaster } from "@mangolabsio/ui/sonner";
```

Every component is its own entry point — `@mangolabsio/ui/button`,
`@mangolabsio/ui/dialog`, `@mangolabsio/ui/section`. There is no barrel, so a
server component importing `Section` does not drag the client bundle of
everything else in with it.

`cn` lives at `@mangolabsio/ui/utils`.

## What is in it

**Primitives** — `alert-dialog`, `avatar`, `button`, `combobox`, `copy-value`,
`dialog`, `dropdown-menu`, `help-tip`, `input`, `label`, `select`, `separator`,
`sonner`, `stateful-button`, `switch`, `textarea`, `tooltip`.

**Layout** — `section`, `page-header`, `detail-header`, `facts`, `empty-state`.

**Chrome and brand** — `theme-provider`, `theme-toggle`, `mark`, `wordmark`,
`icons`.

`Wordmark` takes the product's name: `<Wordmark product="Panel" />`. Mango is
the constant and carries the weight; the product is the part that changes
between the things this library is used to build.

Three things are re-exported from here rather than left to the app, and for the
same reason each time — the app importing its own copy gets a second instance of
a module that keeps state:

- `toast` from `@mangolabsio/ui/sonner`. sonner's queue is module state; a toast
  pushed into a second queue is a toast nobody renders.
- `useTheme` from `@mangolabsio/ui/theme-provider`. next-themes keeps the theme
  in a context, and a second copy reads a context this provider never filled.
- Every Radix primitive, through the components. Direction and portal context
  are shared, and two copies of Radix share nothing.

## The tokens

`styles/theme.css` is the whole design language and is worth reading before
adding to it. Dark is primary and light is a first-class port; every token is
defined in both. Surfaces separate by a lightness step plus a hairline border,
never by a shadow. Amber is the only brand colour and it is rationed to the
mark, focus rings and status — primary buttons stay high-contrast neutral,
because that restraint is what keeps a dense interface from looking like a toy.

Both families of names live there: shadcn's canonical ones, so `shadcn add`
keeps working with no hand-editing, and ours for what shadcn does not model
(`--brand`, `--surface-raised`, `--fg-subtle`, `--success`, `--warning`,
`--highlight`).

An app that does not define `--font-geist-sans` falls back to a system sans
rather than to nothing.

## Interface rules

The rules that shape what goes in here are MangoPanel's, recorded in that
repository's `AGENTS.md` and `docs/architecture.md` § *Copy rules*. The two that
bite most often when writing a component:

- **Never address the reader.** No "you", no "your", in any string a component
  renders.
- **Explanations go behind the field's `?`** (`HelpTip`), never as prose under a
  control.

## Working on it

```bash
pnpm install
pnpm verify          # relative imports, types, lint
```

`shadcn add <component>` still works and writes to `src/components/`. It writes
the aliased import form (`@/lib/utils`), which is right in an app and wrong
here: this package ships source, so a consumer's bundler resolves its imports,
and `@/` belongs to whichever app is compiling. Run `pnpm relativize` afterwards.
`pnpm verify` fails if an aliased import is left behind, so this is a rule rather
than a note.

### Alongside a consumer

A consumer names the git URL, so an edit here does not reach it until it is
pushed. To work on both at once, point the consumer at this checkout and let
pnpm **copy** it in rather than symlink it:

```jsonc
// the consumer's package.json — temporary, do not commit
"dependencies": { "@mangolabsio/ui": "file:../../../mango-ui" },
"dependenciesMeta": { "@mangolabsio/ui": { "injected": true } }
```

`injected` is what makes that work, not a preference. A `link:` dependency is a
symlink whose real path is outside the consumer's project, and **Turbopack will
not resolve a package it finds there** — every import fails with `Module not
found` while `node`'s own resolver finds all of them, which is a confusing
afternoon. `injected` copies the package in instead.

The copy is taken at install time, so an edit here reaches the consumer on its
next `pnpm install`, not on save.

Put the git URL back before committing the consumer. A path on one machine is
not a dependency anywhere else, and its build fails at install with nothing to
say about why.
