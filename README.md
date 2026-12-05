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
