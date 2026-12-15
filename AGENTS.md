# SSE Playground — Engineering Instructions

## Project purpose

SSE Playground demonstrates production-oriented Server-Sent Events
architecture, authentication, connection lifecycle management,
event delivery, reconnection, replay, backpressure, failure
recovery, observability and automated testing.

Treat this repository as a production-quality engineering reference,
not a disposable proof of concept.

## Repository structure

- `backend/` — ASP.NET Core API and backend tests.
- `frontend/` — React, TypeScript, Redux Toolkit and Material UI.
- `e2e/` — Playwright cross-browser end-to-end tests.
- `docs/architecture/` — architecture documentation.
- `docs/adr/` — architecture decision records.
- `.github/workflows/` — continuous integration.
- `.devcontainer/` — reproducible development environment.

## Sources of truth

- `global.json` defines the .NET SDK.
- `backend/Directory.Build.props` defines shared build properties.
- `backend/Directory.Packages.props` defines NuGet package versions.
- `.nvmrc` defines the Node.js version.
- `.editorconfig` defines formatting and coding conventions.
- Package lockfiles define reproducible dependency resolution.
- Architecture documentation and ADRs define approved decisions.

Do not introduce conflicting configuration or hardcoded versions.

## Engineering principles

- Prefer simple, idiomatic and maintainable solutions.
- Prefer standard libraries and framework capabilities.
- Follow existing architecture and repository conventions.
- Apply SOLID, DRY, KISS and YAGNI pragmatically.
- Avoid speculative abstractions and unnecessary dependencies.
- Keep changes focused on the requested scope.
- Do not redesign architecture without explicit approval.
- Preserve existing contracts and observable behavior.
- Do not introduce unrelated refactoring.

## Performance

Optimize in the following order:

1. Algorithms.
2. Data structures.
3. Allocations and memory usage.
4. Synchronization and contention.
5. Micro-optimizations.

Avoid premature optimization.

Use measurements and benchmarks to justify material performance
claims. Never fabricate benchmark results.

Consider realistic workloads, throughput, latency, memory
consumption, allocation rate and garbage collection.

## Reliability and concurrency

Explicitly consider:

- Resource ownership and lifecycle.
- Cancellation and graceful shutdown.
- Race conditions and deadlocks.
- Thread safety and synchronization.
- Bounded queues and backpressure.
- Ordering and duplicate delivery.
- Idempotency and retry behavior.
- Partial failures and recovery.
- Slow consumers and disconnected clients.

Do not use arbitrary delays as synchronization mechanisms.
Do not introduce unbounded retries or unbounded buffering.

## Security

- Never commit credentials, tokens or secrets.
- Validate untrusted input at system boundaries.
- Enforce authentication and authorization on the server.
- Apply least privilege.
- Do not expose sensitive information through logs or errors.
- Do not disable security controls to make tests pass.
- Do not suppress security findings without justification.
- Do not execute untrusted code with privileged credentials.

## Testing

Validate observable production behavior.

Use unit, component, integration, end-to-end and performance
tests according to the affected behavior.

Test success paths, failure paths, boundary conditions,
cancellation and recovery.

Do not weaken assertions, remove meaningful tests or change
production behavior merely to satisfy tests.

Use deterministic synchronization and bounded readiness checks.

## Implementation workflow

1. Inspect relevant implementation, tests and documentation.
2. Identify the owning component and affected contracts.
3. Assess correctness, compatibility and security implications.
4. Implement the smallest complete solution.
5. Add or update relevant tests.
6. Run applicable formatting, build and test commands.
7. Review the complete diff.
8. Report actual results and remaining risks.

## Git and CI

- Work on feature branches.
- Never push directly to the default branch.
- Never force-push or rewrite history without explicit approval.
- Never merge a pull request without explicit authorization.
- Preserve required CI checks and quality gates.
- Do not bypass failing tests or security checks.
- Diagnose failures before retrying.
- Keep commits focused and meaningful.

## Code review

Prioritize findings by severity and practical impact.

Review correctness, security, architecture, concurrency,
performance, compatibility, error handling and test coverage.

Every material finding should identify:

- Location.
- Failure scenario.
- Expected impact.
- Recommended correction.

Distinguish verified defects from hypotheses and style preferences.

## Documentation

Update relevant documentation when behavior, configuration,
contracts or architecture changes.

Record significant architecture decisions in ADRs.
Supersede historical ADRs instead of rewriting their history.

## Reporting

Report:

- Implemented changes.
- Tests and checks actually executed.
- Passed, failed and unexecuted checks.
- Assumptions and unresolved issues.

Never claim that an operation succeeded without evidence.

