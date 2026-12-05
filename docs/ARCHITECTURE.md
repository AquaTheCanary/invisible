# Invisible platform architecture

## North-star architecture

Invisible is intended to become a small PaaS/control plane. The web application is the control plane; it must not itself execute untrusted customer workloads.

### Control plane
- Identity and workspace membership
- Projects, services, environments and deployment records
- Git provider installation and webhook ingestion
- Build configuration and deployment orchestration
- Environment variable metadata and encrypted secret references
- Domains, certificates, routing configuration
- Audit events, usage metering and billing limits

### Execution plane
- Isolated build workers that fetch source and produce immutable artifacts
- Runtime scheduler for web services, workers and scheduled jobs
- Container or microVM isolation, CPU/memory quotas and network policy
- Artifact/object storage and persistent volumes
- Reverse proxy, TLS automation and service discovery
- Health checks, log collection and metrics

### Deployment lifecycle
1. Git webhook or manual deploy request creates a deployment record.
2. Control plane validates permissions, branch and service configuration.
3. A build runner checks out a pinned commit and executes the configured build in an isolated environment.
4. Build output is stored as an immutable artifact or container image.
5. Runtime scheduler creates a new revision and performs health checks.
6. Traffic is switched only after the new revision is healthy.
7. Previous revisions remain available for rollback.

## Security boundaries

- Never execute customer code inside the Next.js control-plane process.
- Never send secrets to browser code.
- Encrypt secrets at rest using a managed key or envelope encryption.
- Scope all resources by workspace and enforce authorization on every API operation.
- Verify Git webhooks and make event handling idempotent.
- Apply build timeouts, resource quotas, egress controls and abuse prevention.
- Keep immutable audit records for deployment and secret changes.

## Phased implementation

1. Product shell, navigation, service model and health endpoint.
2. Authentication, workspace tenancy and persistent database.
3. GitHub App integration and deployment queue.
4. Isolated build runner and artifact storage.
5. Runtime scheduler, routing, TLS and health checks.
6. Logs, metrics, usage metering, limits and rollback.

## Honest status

The current repository implements the first phase's interface and basic health endpoint. Sample service rows are explicitly illustrative. No customer workload is built, run or publicly routed yet.
