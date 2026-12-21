---
description: Data fetching rules for this app. All data fetching happens in Server Components via helper functions in /data that wrap Drizzle ORM queries.
applyTo: "app/**/*.{ts,tsx},components/**/*.{ts,tsx},data/**/*.ts,lib/**/*.ts,db/**/*.ts"
---

# Data Fetching Instructions

Data fetching in this app MUST be done in **Server Components**, and in no other way.

## Forbidden

- No data fetching in Client Components (`"use client"`): no `fetch`/`axios`/SWR/React Query/`useEffect` loading, and no importing from `/data` or `/db`.
- No data fetching through Route Handlers (`app/**/route.ts`) for the app's own UI. Do not create API endpoints just to feed pages.
- No Server Actions for reading data. Server Actions are for mutations only.
- No Drizzle ORM (`db`, `drizzle-orm` operators, schema tables) and no raw SQL used directly inside Server Components, or anywhere in `app/` or `components/`.

## Required

- All database access lives in helper functions in the `/data` directory (project root, e.g. `data/links.ts`). Group helpers by entity, one file per entity.
- Helpers are thin wrappers around Drizzle ORM queries. They import `db` from `@/db` and tables from `@/db/schema`, and return plain typed data.
- Server Components call these helpers directly (`await getLinksByUser(userId)`) and pass the results to child components as props.
- Helper files should start with `import "server-only";` so they can never be bundled into client code.
- Prefer Drizzle's query builder. Use `sql` template fragments only inside `/data` helpers, always parameterized, never string-concatenated.

## Auth and data ownership

- Get the user in the Server Component via Clerk (`await auth()` / `auth.protect()` from `@clerk/nextjs/server`), then pass `userId` into the helper.
- Every helper that returns or changes user-owned data MUST take `userId` and filter by it in the query. A user must never read another user's data. See `.github/instructions/auth.instructions.md`.
- Never accept a user ID from the client as a source of truth.

## Example

```ts
// data/links.ts
import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function getLinksByUser(userId: string) {
  return db
    .select()
    .from(linksTable)
    .where(eq(linksTable.userId, userId))
    .orderBy(desc(linksTable.createdAt));
}
```

```tsx
// app/dashboard/page.tsx (Server Component)
import { auth } from "@clerk/nextjs/server";
import { getLinksByUser } from "@/data/links";

export default async function DashboardPage() {
  const { userId } = await auth.protect();
  const links = await getLinksByUser(userId);
  return <LinksList links={links} />;
}
```

## Before finishing

- Confirm no `db`, `drizzle-orm`, or raw SQL imports exist in `app/` or `components/`.
- Confirm every data read happens in a Server Component through a `/data` helper.
- Confirm every user-owned query is scoped by the Clerk `userId`.
- Run `npm run lint` and `npx tsc --noEmit`.
