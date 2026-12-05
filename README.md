# Invisible

**Invisible, but neccessary**

Invisible is an independent backend and deployment platform project by Convex, LLC. The goal is to make application infrastructure understandable: connect a repository, configure a service, deploy it, and operate it from one calm dashboard.

## Product direction

- Git-connected deployments and build history
- Projects, services, environments and domains
- Build/runtime logs, health and resource visibility
- Environment variables and secret references
- Deployments with preview/production promotion and rollback
- Static sites, web services, background workers and scheduled jobs
- Clear usage limits and a free-first development experience

## Current status

This repository starts the product from a clean foundation. The first milestone is the dashboard and platform architecture. Real workload execution requires a separate build runner, isolated runtime infrastructure, durable storage, networking and secret management. The UI does not claim to deploy workloads until those services are implemented and connected.

## Stack

- Next.js App Router + TypeScript
- React
- CSS design system
- Platform API and worker services to be added behind explicit interfaces

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product principles

1. Infrastructure should feel approachable, not mysterious.
2. Every deployment should be traceable and reversible.
3. Secrets must never be exposed in client-side code or logs.
4. Show honest service status; never fake a successful deploy.
5. Design for a free-first platform without hiding real operating costs.


## Firebase authentication setup

Invisible uses its own Firebase project, `convexllc-invisible`, for identity and Vercel-hosted Next.js route handlers for server-side session verification.

1. In Firebase Console, open `convexllc-invisible` and register a **Web app** if one has not already been registered.
2. In Authentication → Sign-in method, enable Email/Password, Google, GitHub and Microsoft. GitHub and Microsoft also require their OAuth application credentials in the Firebase provider settings.
3. In Authentication → Settings → Authorized domains, add the production Invisible domain and any Vercel preview domain you intend to use.
4. Copy the Web app configuration into the matching `NEXT_PUBLIC_FIREBASE_*` environment variables in Vercel.
5. In Firebase Project settings → Service accounts, generate a private key. In Vercel, add `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` using the matching values from that service-account JSON. Keep these server-only; never commit the JSON key or expose it to the browser.
6. Redeploy the Vercel project after setting the variables.

The login and signup pages use Firebase's browser SDK with local persistence. Successful sign-in exchanges the Firebase ID token for an HTTP-only, secure-in-production session cookie. The dashboard verifies that cookie on the server before rendering. Session cookies are valid for up to 14 days; signing out clears the Invisible session cookie.

See `.env.example` for variable names. Do not put real credentials in that file or commit them.
