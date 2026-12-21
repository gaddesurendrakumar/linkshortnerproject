---
description: Data mutation rules for this app. All mutations happen via Server Actions with strictly typed, Zod-validated arguments, called from Client Components, which delegate to helper functions in /data that wrap Drizzle ORM queries.
applyTo: "app/**/*.{ts,tsx},components/**/*.{ts,tsx},data/**/*.ts,lib/**/*.ts,db/**/*.ts"
---

# Data Mutation Instructions

Data mutations (insert, update, delete) in this app MUST be done through **Server Actions**, and in no other way.

## Flow

Client Component → Server Action (`actions.ts`) → `/data` helper → Drizzle ORM

## Forbidden

- No mutations through Route Handlers (`app/**/route.ts`) or any API endpoint.
- No mutations from Client Components directly, and no importing `/data` or `/db` in Client Components. They only call Server Actions.
- No `FormData` (or `FormData`-derived types) as Server Action parameters. Do not use `<form action={serverAction}>` with `formData.get(...)`. Call actions from event handlers / `useTransition` with typed objects.
- No `any`, `unknown` without validation, or loosely typed arguments (`Record<string, any>`, `object`) on Server Actions.
- No Drizzle ORM (`db`, `drizzle-orm` operators, schema tables) and no raw SQL inside Server Actions or anywhere in `app/` or `components/`. Server Actions never touch the database directly.
- No Server Action trusting a client-supplied user ID.

## Required

### Server Actions

- Live in colocated `actions.ts` files (e.g. `app/dashboard/actions.ts`) starting with `"use server";`.
- Are `async` functions that take a single, explicitly typed argument object (or typed primitives). The type is derived from the Zod schema: `z.infer<typeof schema>`.
- **Every argument MUST be validated with Zod** (`schema.safeParse(input)`) inside the action before any other work, even though TypeScript types exist, since actions are public endpoints.
- Get the user inside the action via Clerk (`await auth()` from `@clerk/nextjs/server`), reject if there is no `userId`, and pass `userId` to the helper. See `.github/instructions/auth.instructions.md`.
- Only orchestrate: validate → authenticate → call a `/data` helper → revalidate (`revalidatePath` / `revalidateTag`) → return a typed result.
- Return a typed result object (e.g. `{ success: true, data } | { success: false, error }`) instead of throwing for expected failures such as validation errors.

### Data helpers (`/data`)

- All database writes live in helper functions in the `/data` directory (e.g. `data/links.ts`), grouped by entity, one file per entity.
- Helpers are thin wrappers around Drizzle ORM queries (`db.insert`, `db.update`, `db.delete`) and have strictly typed parameters.
- Helper files start with `import "server-only";`.
- Every helper that changes user-owned data MUST take `userId` and include it in the `where` clause (or set it on insert). A user must never modify another user's data.
- Prefer Drizzle's query builder. `sql` fragments are allowed only inside `/data` helpers, always parameterized.

### Client Components

- Are the only callers of Server Actions. Import the action and call it from event handlers, typically wrapped in `useTransition`, passing a plain typed object.
- Handle the returned result (show errors, toasts, reset state). Do not perform auth or DB logic in the client.

## Example

```ts
// data/links.ts
import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function insertLink(
  userId: string,
  values: { url: string; slug: string },
) {
  const [link] = await db
    .insert(linksTable)
    .values({ ...values, userId })
    .returning();
  return link;
}

export async function deleteLink(userId: string, linkId: number) {
  await db
    .delete(linksTable)
    .where(and(eq(linksTable.id, linkId), eq(linksTable.userId, userId)));
}
```

```ts
// app/dashboard/actions.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { insertLink } from "@/data/links";

const createLinkSchema = z.object({
  url: z.url(),
  slug: z.string().min(3).max(32),
});

export async function createLink(input: z.infer<typeof createLinkSchema>) {
  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false as const, error: z.flattenError(parsed.error) };
  }

  const { userId } = await auth();
  if (!userId) return { success: false as const, error: "Unauthorized" };

  const link = await insertLink(userId, parsed.data);
  revalidatePath("/dashboard");
  return { success: true as const, data: link };
}
```

```tsx
// components/create-link-form.tsx
"use client";

import { useState, useTransition } from "react";
import { createLink } from "@/app/dashboard/actions";

export function CreateLinkForm() {
  const [isPending, startTransition] = useTransition();
  const [url, setUrl] = useState("");
  const [slug, setSlug] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const result = await createLink({ url, slug });
      if (!result.success) {
        // surface result.error to the user
      }
    });
  }

  // render shadcn/ui <Input />, <Button disabled={isPending} /> ...
}
```

UI for forms must follow `.github/instructions/ui.instructions.md` (shadcn/ui components only).

## Before finishing

- Confirm every mutation goes through a Server Action called from a Client Component.
- Confirm no Server Action parameter is typed as `FormData` or `any`, and each one runs `safeParse` with a Zod schema first.
- Confirm no `db`, `drizzle-orm`, or raw SQL imports exist in `app/` or `components/`.
- Confirm every user-owned write is scoped by the Clerk `userId`.
- Run `npm run lint` and `npx tsc --noEmit`.
