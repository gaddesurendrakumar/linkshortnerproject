---
description: UI rules for this app. All UI must be built with shadcn/ui components.
applyTo: "app/**/*.tsx,components/**/*.tsx,app/**/*.css"
---

# UI Instructions (shadcn/ui)

All UI in this app MUST be built with shadcn/ui components. Do not create custom components unless it is absolutely necessary. Before writing any UI, load the `shadcn` skill (`.agents/skills/shadcn/SKILL.md`) and follow it.

## Project setup (from `npx shadcn@latest info`)

- Style `base-nova`, base **Base UI** (not Radix), Tailwind v4, Next.js App Router (RSC enabled), icon library **lucide** (`lucide-react`).
- Aliases: `@/components/ui` for shadcn components, `@/lib/utils` for `cn()`, `@/hooks` for hooks. Theme tokens live in `app/globals.css`. Edit that file, never create another CSS file.
- Base UI means custom triggers use `render`, not `asChild`. Example: `<Button render={<Link href="/x" />}>Go</Button>`. See `.agents/skills/shadcn/rules/base-vs-radix.md`.
- Toasts use the `toast` component for Base UI projects, not `sonner`.

## Workflow (required for every UI change)

1. Check `components/ui/` for what is already installed. Don't re-add or import components that aren't there.
2. Search before building: `npx shadcn@latest search @shadcn -q "<need>"`.
3. Read the docs before using a component: `npx shadcn@latest docs <component>`, then fetch the URLs. Don't guess APIs.
4. Install with `npx shadcn@latest add <component>`. Use `--dry-run` / `--diff` before updating existing components. Never use `--overwrite` without user approval.
5. Review the added files for correct composition, imports, and the `lucide` icon library.
6. Compose pages from shadcn components. Examples: form = `Field` + `Input` + `Button`; list = `Card` + `Table` + `Badge`; dashboard = `Sidebar` + `Card` + `Chart`.

## No custom components

- Do not create wrapper or lookalike components (custom buttons, cards, modals, inputs, badges, alerts, spinners, skeletons, empty states, etc.).
- Do not hand-edit files in `components/ui/` except to apply an intentional, project-wide design change.
- Application-level components (e.g. a link list row) are allowed only if no shadcn component or block fits. They must be composed entirely of shadcn components and live in `components/`, not `components/ui/`. State the reason in the PR or response.
- Prefer shadcn blocks and registry items (`npx shadcn@latest search`) before writing a layout from scratch.

## Component selection

| Need | Use |
| --- | --- |
| Actions / links styled as buttons | `Button` (variants/sizes) |
| Forms | `FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch` |
| Input with an attached button/icon | `InputGroup`, `InputGroupInput`, `InputGroupAddon` |
| Data display | `Table`, `Card`, `Badge`, `Avatar` |
| Navigation | `Sidebar`, `NavigationMenu`, `Breadcrumb`, `Tabs`, `Pagination` |
| Overlays | `Dialog`, `Sheet`, `Drawer`, `AlertDialog` (confirmations) |
| Menus / tooltips | `DropdownMenu`, `Tooltip`, `Popover` |
| Feedback | `toast`, `Alert`, `Progress`, `Skeleton`, `Spinner` |
| Empty states | `Empty` |
| Dividers | `Separator` |

## Critical rules

Full Incorrect/Correct examples are in `.agents/skills/shadcn/rules/`.

**Styling** (`styling.md`)
- `className` is for layout only. Never override component colors or typography.
- Use semantic tokens (`bg-primary`, `text-muted-foreground`, `bg-background`). No raw colors like `bg-blue-500` and no manual `dark:` color overrides.
- No `space-x-*` / `space-y-*`. Use `flex` with `gap-*` (`flex flex-col gap-4`).
- Use `size-*` when width and height match. Use `truncate` for ellipsis.
- Use `cn()` for conditional classes. No manual `z-index` on overlays.
- Use built-in variants (`variant="outline"`, `size="sm"`) before adding styles.

**Forms** (`forms.md`)
- Layout with `FieldGroup` + `Field`, never `div` with `space-y-*` or `grid gap-*`.
- Validation: `data-invalid` on `Field`, `aria-invalid` on the control. Disabled: `data-disabled` on `Field`, `disabled` on the control.
- Group related checkboxes/radios with `FieldSet` + `FieldLegend`. Use `ToggleGroup` for 2-7 option sets.
- Inside `InputGroup`, use `InputGroupInput` / `InputGroupTextarea`, never raw `Input` / `Textarea`.

**Composition** (`composition.md`)
- Items go inside their group (`SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`, `CommandItem` in `CommandGroup`).
- `Dialog`, `Sheet`, and `Drawer` always need a title (`DialogTitle` etc.). Use `className="sr-only"` if it is hidden.
- Use full `Card` composition: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- `TabsTrigger` must be inside `TabsList`. `Avatar` always needs `AvatarFallback`.
- `Button` has no loading prop. Compose `Spinner` + `data-icon` + `disabled`.
- Use `Alert`, `Empty`, `Separator`, `Skeleton`, and `Badge` instead of styled `div`s/`span`s/`hr`s.

**Icons** (`icons.md`)
- Import from `lucide-react`.
- In a `Button`, put `data-icon="inline-start"` or `"inline-end"` on the icon.
- No sizing classes (`size-4`, `w-4 h-4`) on icons inside shadcn components.
- Pass icons as components (`icon={CheckIcon}`), not string keys.

## Next.js / RSC

- `components/ui/*` files that use hooks or browser APIs need `"use client"`. Keep pages and layouts as Server Components and only mark the smallest necessary leaf as a client component.
- Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Before finishing

- Confirm no custom UI markup replaces an available shadcn component.
- Confirm every imported component exists in `components/ui/`.
- Run `npm run lint` and `npx tsc --noEmit`.
