---
description: Auth rules for this app. All authentication and authorization is handled exclusively by Clerk.
applyTo: "app/**/*.{ts,tsx},components/**/*.{ts,tsx},lib/**/*.ts,db/**/*.ts,proxy.ts"
---

# Auth Instructions (Clerk)

All authentication and authorization in this app MUST be handled by Clerk (`@clerk/nextjs`). Auth MUST NOT be handled in any other way.

## Required: load the skill first

Any time Clerk-related code is generated or changed (middleware/proxy, route protection, Server Actions, Route Handlers, sign-in/sign-up, user data, caching of user data), load and follow the `clerk-nextjs-patterns` skill (`.agents/skills/clerk-nextjs-patterns/SKILL.md`) and the matching reference before writing code:

| Task | Reference |
| --- | --- |
| Server vs client auth (`auth()` vs hooks) | `.agents/skills/clerk-nextjs-patterns/references/server-vs-client.md` |
| Protect routes | `.agents/skills/clerk-nextjs-patterns/references/middleware-strategies.md` |
| Protect Server Actions | `.agents/skills/clerk-nextjs-patterns/references/server-actions.md` |
| API route auth (401 vs 403) | `.agents/skills/clerk-nextjs-patterns/references/api-routes.md` |
| User-scoped caching | `.agents/skills/clerk-nextjs-patterns/references/caching-auth.md` |

Don't guess Clerk APIs. This app uses `@clerk/nextjs` v7 on Next.js with `proxy.ts` (not `middleware.ts`). Also read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Forbidden

- No custom auth: no hand-rolled sessions, cookies, JWT issuing/verification, password handling, OAuth flows, or API-key/basic auth.
- No other auth libraries (NextAuth/Auth.js, Better Auth, Lucia, Supabase Auth, Firebase Auth, Passport, etc.).
- No custom user/credential tables for authentication. Never store passwords or session tokens in the database.
- No custom sign-in/sign-up forms that bypass Clerk. Use Clerk's components (`SignIn`, `SignUp`, `SignInButton`, `SignUpButton`, `UserButton`) or Clerk's account portal.
- Don't trust client-supplied user IDs. Always derive the user from Clerk on the server.

## Setup

- `proxy.ts` at the project root runs bare `clerkMiddleware()`. Keep it bare. Do not add `createRouteMatcher` (deprecated in `@clerk/nextjs` 7).
- `app/layout.tsx` wraps the app in `<ClerkProvider>`.
- Secrets come from env vars only: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. Never hardcode or commit keys; keep them in `.env.local`.

## Rules

- **Protect in each resource**: call `await auth.protect()` in every protected page, Route Handler, and Server Action. The proxy alone is not protection.
- **Server code**: use `await auth()` (from `@clerk/nextjs/server`) to get `userId`; use `currentUser()` only when full user data is required.
- **Client code**: use Clerk hooks (`useAuth`, `useUser`) only for UI state, never for authorization decisions.
- **Server Actions**: verify `userId` at the top of every action that mutates data.
- **API routes**: return `401` when unauthenticated and `403` when authenticated but not permitted.
- **Data ownership**: scope every database query and mutation by the Clerk `userId` (e.g. a `userId` column on links). A user must never read or modify another user's data.
- **Caching**: never cache user-specific data without user-scoped keys (see `caching-auth.md`).
- **UI**: Clerk components are allowed. Any surrounding UI must still follow `.github/instructions/ui.instructions.md` (shadcn/ui).

## Before finishing

- Confirm no auth is handled outside Clerk.
- Confirm every protected page, handler, and action calls `auth.protect()` / checks `userId`.
- Confirm all data access is scoped to the Clerk `userId`.
- Run `npm run lint` and `npx tsc --noEmit`.
